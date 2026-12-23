
import React, { useMemo, useState } from 'react';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AddOrEdit from './add-or-edit';
import Icon from '@/assets/icons';
import { SETTINGS_ITEM_VIEW_MODE } from '../../../global-config';
import { formatDateToString } from '@/global';
import {
    deletePolicyMemosGuidelines,
    fetchPolicyMemosGuidelinesAll
} from './services';
import { I_PolicyMemosAndGuidelines } from './types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';
import { KEYS_PERMISSIONS } from '@/constants/keys-permissions';
import { usePermissions } from '@/hooks/permissions';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';

// region Main Component
export default function SettingsPolicyMemosGuidelines() {

    const { hasPermission } = usePermissions();

    const permitCreate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE);
    const permitUpdate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE);
    const permitDelete = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE);

    // region TanStack Query
    const queryClient = useQueryClient();

    const {
        data: policyMemosGuidelinesAllData = [],
        isLoading,
        isFetching
    } = useQuery({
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
            await queryClient.invalidateQueries({
                queryKey: [KEYS_CACHE_TAN_STACK.POLICY_MEMOS_AND_GUIDELINES.ALL]
            });
        },
        onError: (error) => {
            console.log('Unable to delete Policy Memos & Guidelines');
            console.log(error.message);
        }
    });

    // region State
    const [viewMode, setViewMode] = useState<SETTINGS_ITEM_VIEW_MODE>(
        SETTINGS_ITEM_VIEW_MODE.read
    );

    const [editItemId, setEditItemId] = useState<string | null>(null);
    const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);

    // region Current Folder Items
    const filteredItems = useMemo(() => {
        return policyMemosGuidelinesAllData
            .filter(
                (item: I_PolicyMemosAndGuidelines) =>
                    item.parent_id === currentFolderId
            )
            .sort((a: I_PolicyMemosAndGuidelines, b: I_PolicyMemosAndGuidelines) => {
                if (a.type === b.type) return 0;
                return a.type === 'folder' ? -1 : 1;
            });
    }, [policyMemosGuidelinesAllData, currentFolderId]);

    // region Current Folder Details
    const currentFolder = policyMemosGuidelinesAllData.find(
        (item: I_PolicyMemosAndGuidelines) =>
            item.id === currentFolderId
    );

    // region Handlers
    function handleAddClick() {
        setEditItemId(null);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.create);
    }

    function handleEditClick(id: string) {
        setEditItemId(id);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.update);
    }

    function handleCancel() {
        setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
        setEditItemId(null);
    }

    function handleDelete(id: string) {
        deleteMutation.mutate(id);
        setEditItemId(null);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
    }

    function handleFolderClick(id: string) {
        setCurrentFolderId(id);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
        setEditItemId(null);
    }

    function handleBackClick() {
        setCurrentFolderId(currentFolder?.parentid ?? null);
        setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
        setEditItemId(null);
    }

    return (
        <>
            {(isFetching || isLoading) && <AXPageLoader />}
            <div className="ax-flex ax-flex-col ax-gap-3">
                {/* Header Section */}
                <div className="ax-flex ax-items-center ax-justify-between">
                    <div className="ax-flex ax-items-center ax-gap-2">
                        {currentFolderId && (
                            <AXButton
                                propsLabel="Back"
                                propsStartIcon={
                                    <Icon name="arrow-left" size={18} />
                                }
                                propsSize="sm"
                                propsClassName="ax-bg-gray-100 ax-text-gray-700 ax-rounded-md"
                                onClick={handleBackClick}
                            />
                        )}
                        <h3 className="ax-text-lg ax-font-semibold ax-text-primary ax-m-0">
                            {currentFolder?.title || 'Policy Memos & Guidelines'}
                        </h3>
                    </div>
                    {permitCreate && (
                        <AXButton
                            propsLabel="Add"
                            propsStartIcon={<Icon name="plus" size={20} />}
                            propsSize="sm"
                            propsClassName="ax-bg-primary ax-text-white ax-rounded-md ax-ps-1"
                            onClick={handleAddClick}
                        />
                    )}
                </div>
                {/* Create Form */}
                {viewMode === SETTINGS_ITEM_VIEW_MODE.create && (
                    <AddOrEdit
                        propsViewMode={viewMode}
                        propsParentId={currentFolderId}
                        propsHandleCancel={handleCancel}
                    />
                )}
                {/* Folder and File Listing */}
                <div className="ax-flex ax-flex-col ax-gap-4">
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item: I_PolicyMemosAndGuidelines) => (
                            <React.Fragment key={item.id}>
                                {/* Item Card */}
                                <AXCard
                                    propsSize="md"
                                    propsClassName="ax-shadow-sm ax-border ax-border-gray-200 ax-rounded-xl ax-bg-white ax-transition-all"
                                    propsHeaderClassName="ax-border-b ax-border-gray-200 ax-px-4 ax-py-3 ax-bg-gray-50 ax-rounded-t-xl"
                                    propsBodyClassName="ax-px-4 ax-py-4"
                                    propsFooterClassName="ax-border-t ax-border-gray-200 ax-px-4 ax-py-3"
                                    propsHeader={
                                        <div className="ax-flex ax-items-center ax-gap-3">
                                            <Icon
                                                name={
                                                    item.type === 'folder'
                                                        ? 'folder'
                                                        : 'file'
                                                }
                                                size={22}
                                            />
                                            <h5 className="ax-font-semibold ax-text-lg ax-m-0 ax-text-gray-800">
                                                {item.title}
                                            </h5>
                                        </div>
                                    }
                                    propsBody={
                                        <div className="ax-flex ax-flex-col ax-gap-2">
                                            <div className="ax-text-xs ax-text-gray-500">
                                                <span className="ax-font-semibold">
                                                    Type:
                                                </span>{' '}
                                                {item.type}
                                            </div>
                                            <div className="ax-text-xs ax-text-gray-500">
                                                <span className="ax-font-semibold">
                                                    Modified by:
                                                </span>{' '}
                                                {item.modifier?.first_name}{' '}
                                                {item.modifier?.last_name}
                                                {' | '}
                                                {formatDateToString(
                                                    item.modified_at,
                                                    'datetime'
                                                )}
                                            </div>
                                        </div>
                                    }
                                    propsFooter={
                                        <div className="ax-flex ax-items-center ax-gap-2 ax-justify-end ax-w-full">
                                            {/* Open Folder */}
                                            {item.type === 'folder' && (
                                                <AXButton
                                                    propsLabel="Open"
                                                    propsSize="sm"
                                                    propsClassName="ax-bg-primary ax-text-white ax-rounded-lg ax-px-3 ax-py-1"
                                                    onClick={() => handleFolderClick(item.id)}
                                                />
                                            )}
                                            {/* Edit */}
                                            {permitUpdate && (
                                                <AXButton
                                                    propsLabel="Edit"
                                                    propsSize="sm"
                                                    propsClassName="ax-bg-gray-100 ax-text-gray-700 hover:ax-bg-gray-200 ax-rounded-lg ax-px-3 ax-py-1"
                                                    onClick={() => handleEditClick(item.id)}
                                                    propsDisabled={
                                                        viewMode === SETTINGS_ITEM_VIEW_MODE.update &&
                                                        editItemId === item.id
                                                    }
                                                />
                                            )}
                                            {/* Delete */}
                                            {permitDelete && (
                                                <AXButton
                                                    propsLabel="Delete"
                                                    propsSize="sm"
                                                    propsClassName="ax-bg-red-50 ax-text-red-danger hover:ax-bg-red-100 ax-rounded-lg ax-px-3 ax-py-1"
                                                    onClick={() => handleDelete(item.id)}
                                                />
                                            )}
                                        </div>
                                    }
                                />

                                {/* Edit Form */}
                                {viewMode === SETTINGS_ITEM_VIEW_MODE.update &&
                                    editItemId === item.id && (
                                        <div className="ax-pl-6 ax-border-l-2 ax-border-primary ax-ml-4 ax-my-2">
                                            <AddOrEdit
                                                propsViewMode={viewMode}
                                                propsItemData={item}
                                                propsParentId={currentFolderId}
                                                propsHandleCancel={handleCancel}
                                            />
                                        </div>
                                    )}
                            </React.Fragment>
                        ))
                    ) : (<AXNoResults />)}
                </div>
            </div>
        </>
    );
}