
import { useEffect, useMemo, useState } from 'react';
import { SELECT_YES_NO_OPTIONS, SETTINGS_ITEM_VIEW_MODE } from '../../../global-config';
import { formatGMTDateTime } from '@/global';
import { deletePolicyMemosGuidelines, fetchPolicyMemosGuidelinesAll } from './services';
import { I_PolicyMemosAndGuidelines } from './types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { KEYS_PERMISSIONS } from '@/constants/keys-permissions';
import { usePermissions } from '@/hooks/permissions';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { deleteBlob, downloadBlob } from '@/services/blob';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';
import AddOrEditFile from './add-or-edit-file';
import AddOrEditFolder from './add-or-edit-folder';
import Icon from '@/assets/icons';

// region Main Component
export default function SettingsPolicyMemosGuidelines() {
    const [viewMode, setViewMode] = useState<SETTINGS_ITEM_VIEW_MODE>(SETTINGS_ITEM_VIEW_MODE.read);
    const [editItemId, setEditItemId] = useState<string | null>(null);
    const [createType, setCreateType] = useState<'folder' | 'file' | null>(null);
    const [currentParentId, setCurrentParentId] = useState<string | null>(null);
    const [renderFolderFilesItems, setRenderFolderFilesItems] = useState<I_PolicyMemosAndGuidelines[]>([]);
    const [downloadingId, setDownloadingId] = useState<string | null>(null);
    const [actionError, setActionError] = useState<string>('');

    const { hasPermission } = usePermissions();
    const permitCreate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE);
    const permitUpdate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE);
    const permitDelete = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE);

    // region TanStack Query
    const queryClient = useQueryClient();

    const { data: policyMemosGuidelinesAllData = [], isLoading, isFetching, isError } = useQuery({
        queryKey: [KEYS_CACHE_TAN_STACK.POLICY_MEMOS_AND_GUIDELINES.ALL],
        queryFn: fetchPolicyMemosGuidelinesAll,
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        refetchOnWindowFocus: true,
        refetchOnReconnect: true,
        refetchOnMount: true,
        retry: 1
    });

    const deleteMutation = useMutation({
        mutationFn: async (item: I_PolicyMemosAndGuidelines) => {
            await deletePolicyMemosGuidelines(item.id);
            if (item.type === 'file' && item.storage_key) {
                await deleteBlob(item.storage_key);
            }
        },
        onSuccess: async () => {
            setActionError('');
            await queryClient.invalidateQueries({ queryKey: [KEYS_CACHE_TAN_STACK.POLICY_MEMOS_AND_GUIDELINES.ALL] });
        },
        onError: (error) => {
            console.log('Unable to delete Policy Memos & Guidelines');
            console.log(error.message);
            setActionError(error.message || 'Unable to delete item');
        }
    });

    // region Folder / File Filtering
    function getItemsByParentId(items: I_PolicyMemosAndGuidelines[], parentId: string | null): I_PolicyMemosAndGuidelines[] {
        return items
            .filter((item: I_PolicyMemosAndGuidelines) => item.parent_id === parentId)
            .sort((a: I_PolicyMemosAndGuidelines, b: I_PolicyMemosAndGuidelines) => {
                if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
                return new Date(b.modified_at).getTime() - new Date(a.modified_at).getTime();
            });
    }

    const breadcrumbs = useMemo(() => {
        const trail: I_PolicyMemosAndGuidelines[] = [];
        const visited = new Set<string>();
        let pointerId = currentParentId;

        while (pointerId && !visited.has(pointerId)) {
            visited.add(pointerId);
            const folder = policyMemosGuidelinesAllData.find(
                (item: I_PolicyMemosAndGuidelines) => item.id === pointerId
            );
            if (!folder) break;
            trail.unshift(folder);
            pointerId = folder.parent_id;
        }

        return trail;
    }, [policyMemosGuidelinesAllData, currentParentId]);

    useEffect(() => {
        if (!policyMemosGuidelinesAllData.length) {
            setRenderFolderFilesItems([]);
            return;
        }
        setRenderFolderFilesItems(getItemsByParentId(policyMemosGuidelinesAllData, currentParentId));
    }, [policyMemosGuidelinesAllData, currentParentId]);

    function handleFolderClick(id: string | null) {
        setCurrentParentId(id);
        setRenderFolderFilesItems(getItemsByParentId(policyMemosGuidelinesAllData, id));
    }

    function handleBackClick() {
        const currentFolder = breadcrumbs[breadcrumbs.length - 1];
        handleFolderClick(currentFolder?.parent_id ?? null);
    }

    // region Handlers
    function handleAddFileClick() {
        setEditItemId(null);
        setCreateType('file');
        setViewMode(SETTINGS_ITEM_VIEW_MODE.create);
    }

    function handleAddFolderClick() {
        setEditItemId(null);
        setCreateType('folder');
        setViewMode(SETTINGS_ITEM_VIEW_MODE.create);
    }

    function handleEditClick(id: string) {
        setCreateType(null);
        setEditItemId(id);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.update);
    }

    function handleCancel() {
        setCreateType(null);
        setEditItemId(null);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
    }

    function handleDelete(item: I_PolicyMemosAndGuidelines) {
        setActionError('');
        deleteMutation.mutate(item);
        setCreateType(null);
        setEditItemId(null);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
    }

    const editItemData = renderFolderFilesItems.find((item) => item.id === editItemId);

    async function handleFileDownload(item: I_PolicyMemosAndGuidelines) {
        if (!item.storage_key || downloadingId === item.id) return;
        setActionError('');
        setDownloadingId(item.id);
        try {
            await downloadBlob(item.storage_key, item.title);
        } catch (error: any) {
            setActionError(error?.message || 'Unable to download file');
        } finally {
            setDownloadingId(null);
        }
    }

    return (
        <>
            {(isFetching || isLoading) && <AXPageLoader />}
            <div className="ax-flex ax-flex-col ax-gap-3">
                <div className="ax-flex ax-flex-wrap ax-items-center ax-justify-between ax-gap-2">
                    <h3 className="ax-text-lg ax-font-semibold ax-text-primary ax-m-0">Policy Memos & Guidelines</h3>
                    <div className="ax-flex ax-items-center ax-gap-2">
                        {permitCreate && (
                            <AXButton propsLabel="Add File" propsStartIcon={<Icon name="plus" size={20} />} propsSize="sm" propsClassName="ax-bg-primary ax-text-white ax-rounded-md ax-ps-1" onClick={handleAddFileClick} />
                        )}
                        {permitCreate && (
                            <AXButton propsLabel="Add Folder" propsStartIcon={<Icon name="plus" size={20} />} propsSize="sm" propsClassName="ax-bg-primary ax-text-white ax-rounded-md ax-ps-1" onClick={handleAddFolderClick} />
                        )}
                    </div>
                </div>

                {currentParentId && (
                    <nav aria-label="Folder breadcrumb" className="ax-flex ax-flex-wrap ax-items-center ax-gap-2 ax-px-3 ax-py-2 ax-bg-gray-50 ax-border ax-border-gray-200 ax-rounded-lg">
                        <AXButton propsLabel="Back" propsStartIcon={<Icon name="arrow-left" size={14} />} propsSize="xs" propsClassName="ax-bg-white ax-border ax-border-gray-200 ax-text-gray-700 hover:ax-bg-gray-100 ax-rounded-md ax-gap-1" onClick={handleBackClick} />

                        <div className="ax-flex ax-flex-wrap ax-items-center ax-gap-1 ax-text-xs ax-min-w-0">
                            <button type="button" aria-label="Home" title="Home" className="ax-inline-flex ax-items-center ax-bg-transparent ax-border-0 ax-p-0 ax-text-primary hover:ax-opacity-80 ax-cursor-pointer" onClick={() => handleFolderClick(null)}>
                                <Icon name="house-door" size={14} />
                            </button>

                            {breadcrumbs.map((folder, index) => {
                                const isLast = index === breadcrumbs.length - 1;
                                return (
                                    <div key={folder.id} className="ax-inline-flex ax-items-center ax-gap-1 ax-min-w-0">
                                        <Icon name="chevron-right" size={12} className="ax-text-gray-400 ax-shrink-0" />
                                        {isLast ? (
                                            <span className="ax-text-xs ax-font-semibold ax-text-gray-700 ax-line-clamp-1" aria-current="page" title={folder.title}>{folder.title}</span>
                                        ) : (
                                            <button type="button" className="ax-bg-transparent ax-border-0 ax-p-0 ax-text-xs ax-font-medium ax-text-primary hover:ax-underline ax-cursor-pointer ax-line-clamp-1" title={folder.title} onClick={() => handleFolderClick(folder.id)}>
                                                {folder.title}
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </nav>
                )}

                {viewMode === SETTINGS_ITEM_VIEW_MODE.create && createType === 'folder' && (
                    <AddOrEditFolder propsViewMode={viewMode} propsParentId={currentParentId} propsHandleCancel={handleCancel} />
                )}

                {viewMode === SETTINGS_ITEM_VIEW_MODE.create && createType === 'file' && (
                    <AddOrEditFile propsViewMode={viewMode} propsParentId={currentParentId} propsHandleCancel={handleCancel} />
                )}

                {viewMode === SETTINGS_ITEM_VIEW_MODE.update && editItemData?.type === 'folder' && (
                    <AddOrEditFolder propsViewMode={viewMode} propsItemData={editItemData} propsParentId={currentParentId} propsHandleCancel={handleCancel} />
                )}

                {viewMode === SETTINGS_ITEM_VIEW_MODE.update && editItemData?.type === 'file' && (
                    <AddOrEditFile propsViewMode={viewMode} propsItemData={editItemData} propsParentId={currentParentId} propsHandleCancel={handleCancel} />
                )}

                {isError && (
                    <div className="ax-p-3 ax-rounded-lg ax-bg-danger-light ax-text-danger ax-text-sm ax-font-medium" role="alert">Unable to load Policy Memos & Guidelines. Please refresh and try again.</div>
                )}

                {actionError && (
                    <div className="ax-p-3 ax-rounded-lg ax-bg-danger-light ax-text-danger ax-text-sm ax-font-medium" role="alert">{actionError}</div>
                )}

                <div className="ax-flex ax-flex-col ax-gap-2 ax-mb-3">
                    {renderFolderFilesItems.length > 0 ? (
                        renderFolderFilesItems.map((item: I_PolicyMemosAndGuidelines) => {
                            const isFolder = item.type === 'folder';
                            const modifiedBy = [item.modifier?.first_name, item.modifier?.last_name].filter(Boolean).join(' ') || '—';
                            const modifiedDate = formatGMTDateTime(item.modified_at, true);

                            return (
                                <AXCard
                                    key={item.id}
                                    propsSize="sm"
                                    propsClassName="ax-shadow-sm ax-border ax-border-gray-200 ax-rounded-lg ax-bg-white"
                                    propsBodyClassName="ax-p-3 sm:ax-py-2 sm:ax-px-3 md:ax-px-4"
                                    propsBody={
                                        <div className="ax-flex ax-flex-col sm:ax-flex-row sm:ax-items-center ax-justify-between ax-gap-3 lg:ax-gap-4">
                                            <div className="ax-flex ax-flex-col sm:ax-grid sm:ax-grid-cols-2 lg:ax-flex lg:ax-flex-row lg:ax-items-center ax-flex-1 ax-min-w-0 ax-gap-2 sm:ax-gap-3 lg:ax-gap-4">
                                                <div className="ax-flex ax-items-center ax-gap-2 sm:ax-col-span-2 lg:ax-flex-1 ax-min-w-0">
                                                    <Icon name={isFolder ? 'folder-fill' : 'file-earmark-text'} size={18} className="ax-text-primary ax-shrink-0" />
                                                    {isFolder ? (
                                                        <button type="button" className="ax-inline-flex ax-items-center ax-bg-transparent ax-border-0 ax-p-0 ax-text-left ax-text-sm ax-font-semibold ax-text-primary ax-cursor-pointer ax-min-w-0" title={`Open ${item.title}`} onClick={() => handleFolderClick(item.id)}>
                                                            <span className="ax-line-clamp-1">{item.title}</span>
                                                        </button>
                                                    ) : (
                                                        <button type="button" className="ax-inline-flex ax-items-center ax-gap-1 ax-bg-transparent ax-border-0 ax-p-0 ax-text-left ax-text-sm ax-font-semibold ax-text-primary ax-cursor-pointer ax-min-w-0" title={`Download ${item.title}`} disabled={downloadingId === item.id} onClick={() => handleFileDownload(item)}>
                                                            <span className="ax-line-clamp-1">{downloadingId === item.id ? `${item.title} (Downloading...)` : item.title}</span>
                                                        </button>
                                                    )}
                                                </div>

                                                <div className="ax-flex ax-flex-col lg:ax-w-1/4 ax-min-w-0">
                                                    <span className="ax-text-sm ax-font-semibold ax-text-primary">Modified</span>
                                                    <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1" title={`${modifiedBy} | ${modifiedDate}`}>{modifiedBy} | {modifiedDate}</span>
                                                </div>

                                                <div className="ax-flex ax-flex-col ax-min-w-100">
                                                    <span className="ax-text-sm ax-font-semibold ax-text-primary">Is Archived</span>
                                                    <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1">{item.is_archived ? SELECT_YES_NO_OPTIONS.Yes : SELECT_YES_NO_OPTIONS.No}</span>
                                                </div>
                                            </div>
                                            <div className="ax-flex ax-items-center ax-justify-end ax-gap-2 ax-shrink-0">
                                                {permitUpdate && (
                                                    <AXButton propsLabel="Edit" propsLabelClassName="sm:ax-hidden xl:ax-inline" propsStartIcon={<Icon name="pencil" size={12} />} propsSize="xs" propsClassName="ax-bg-gray-100 ax-text-gray-700 hover:ax-bg-gray-200 ax-rounded-md ax-gap-1" onClick={() => handleEditClick(item.id)} propsDisabled={viewMode === SETTINGS_ITEM_VIEW_MODE.update && editItemId === item.id} />
                                                )}
                                                {permitDelete && (
                                                    <AXButton propsLabel="Delete" propsLabelClassName="sm:ax-hidden xl:ax-inline" propsStartIcon={<Icon name="trash" size={12} />} propsSize="xs" propsClassName="ax-bg-danger-light ax-text-danger hover:ax-bg-danger hover:ax-text-white ax-rounded-md ax-gap-1" onClick={() => handleDelete(item)} propsLoading={deleteMutation.isPending && deleteMutation.variables?.id === item.id} propsDisabled={deleteMutation.isPending} />
                                                )}
                                            </div>
                                        </div>
                                    }
                                />
                            );
                        })
                    ) : (!isError && <AXNoResults />)}
                </div>
            </div>
        </>
    );
}