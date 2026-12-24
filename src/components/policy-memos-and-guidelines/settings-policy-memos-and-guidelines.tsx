
import { useMemo, useState } from 'react';
import { SELECT_YES_NO_OPTIONS, SETTINGS_ITEM_VIEW_MODE } from '../../../global-config';
import { formatGMTDateTime } from '@/global';
import { deletePolicyMemosGuidelines, fetchPolicyMemosGuidelinesAll } from './services';
import { I_PolicyMemosAndGuidelines } from './types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { KEYS_PERMISSIONS } from '@/constants/keys-permissions';
import { usePermissions } from '@/hooks/permissions';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';
import Icon from '@/assets/icons';

// region Main Component
export default function SettingsPolicyMemosGuidelines() {
    const [viewMode, setViewMode] = useState<SETTINGS_ITEM_VIEW_MODE>(SETTINGS_ITEM_VIEW_MODE.read);
    const [editItemId, setEditItemId] = useState<string | null>(null);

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
        mutationFn: (id: string) => deletePolicyMemosGuidelines(id),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: [KEYS_CACHE_TAN_STACK.POLICY_MEMOS_AND_GUIDELINES.ALL] });
        },
        onError: (error) => {
            console.log('Unable to delete Policy Memos & Guidelines');
            console.log(error.message);
        }
    });

    // region Root Items (parent_id === null, folders first then files)
    const filteredRootItems: I_PolicyMemosAndGuidelines[] = useMemo(() => {
        if (!policyMemosGuidelinesAllData.length) return [];

        return policyMemosGuidelinesAllData
            .filter((item: I_PolicyMemosAndGuidelines) => item.parent_id === null)
            .sort((a: I_PolicyMemosAndGuidelines, b: I_PolicyMemosAndGuidelines) => {
                if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
                return new Date(b.modified_at).getTime() - new Date(a.modified_at).getTime();
            });
    }, [policyMemosGuidelinesAllData]);

    // region Handlers
    function handleAddFileClick() {
        setEditItemId(null);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.create);
    }

    function handleAddFolderClick() {
        setEditItemId(null);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.create);
    }

    function handleEditClick(id: string) {
        setEditItemId(id);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.update);
    }

    function handleCancel() {
        setEditItemId(null);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
    }

    function handleDelete(id: string) {
        deleteMutation.mutate(id);
        setEditItemId(null);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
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

                {isError && (
                    <div className="ax-p-3 ax-rounded-lg ax-bg-danger-light ax-text-danger ax-text-sm ax-font-medium" role="alert">Unable to load Policy Memos & Guidelines. Please refresh and try again.</div>
                )}

                <div className="ax-flex ax-flex-col ax-gap-2 ax-mb-3">
                    {filteredRootItems.length > 0 ? (
                        filteredRootItems.map((item: I_PolicyMemosAndGuidelines) => {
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
                                                    <span className="ax-text-sm ax-font-semibold ax-text-primary ax-line-clamp-1" title={item.title}>{item.title}</span>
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
                                                    <AXButton propsLabel="Delete" propsLabelClassName="sm:ax-hidden xl:ax-inline" propsStartIcon={<Icon name="trash" size={12} />} propsSize="xs" propsClassName="ax-bg-danger-light ax-text-danger hover:ax-bg-danger hover:ax-text-white ax-rounded-md ax-gap-1" onClick={() => handleDelete(item.id)} propsLoading={deleteMutation.isPending && deleteMutation.variables === item.id} propsDisabled={deleteMutation.isPending} />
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