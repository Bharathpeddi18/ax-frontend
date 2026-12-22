import React, { useMemo, useState } from 'react';
import AXButton from '@/ax-reusable-components/ax-button/ax-button';
import AXCard from '@/ax-reusable-components/ax-card/ax-card';
import AddOrEdit from './add-or-edit';
import Icon from '@/assets/icons';
import { SELECT_YES_NO_OPTIONS, SETTINGS_ITEM_VIEW_MODE } from '../../../../../global-config';
import { formatDateToString } from '@/global';
import { deleteQuickLinks, fetchQuickLinksAll } from './services';
import { I_QuickLinks } from './types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import AXPageLoader from '@/ax-reusable-components/ax-page-loader/ax-page-loader';
import { KEYS_PERMISSIONS } from '@/constants/keys-permissions';
import { usePermissions } from '@/hooks/permissions';
import AXNoResults from '@/ax-reusable-components/ax-no-results/ax-no-results';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';

// region Main Component
export default function QuickLinks() {
    const { hasPermission } = usePermissions();

    const permitCreate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE);
    const permitUpdate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE);
    const permitDelete = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE);

    // region tanstack
    const queryClient = useQueryClient();

    const { data: quickLinksAllData, isLoading, isFetching } = useQuery({
        queryKey: [KEYS_CACHE_TAN_STACK.QUICK_LINKS.ALL],
        queryFn: fetchQuickLinksAll,
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        refetchOnWindowFocus: true,
        refetchOnReconnect: true,
        refetchOnMount: true,
        retry: 1
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => deleteQuickLinks(id),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [KEYS_CACHE_TAN_STACK.QUICK_LINKS.ALL]
            });
        },
        onError: (error) => {
            console.log('Unable to delete Quick Links');
            console.log(error.message);
        }
    });

    // State
    const [viewMode, setViewMode] = useState<SETTINGS_ITEM_VIEW_MODE>(SETTINGS_ITEM_VIEW_MODE.read);
    const [editItemId, setEditItemId] = useState<string | null>(null);

    const filteredQuickLinks: I_QuickLinks[] = useMemo(() => {
        if (quickLinksAllData && quickLinksAllData.length > 0) {
            return quickLinksAllData.filter((item: I_QuickLinks) => item.id);
        } else {
            return [];
        }
    }, [quickLinksAllData]);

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

    return (
        <>
            {(isFetching || isLoading) && <AXPageLoader />}

            <div className="ax-flex ax-flex-col ax-gap-3">

                {/* Header section */}
                <div className="ax-flex ax-items-center ax-justify-between">
                    <h3 className="ax-text-lg ax-font-semibold ax-text-primary ax-m-0">
                        Quick Links
                    </h3>

                    {permitCreate &&
                        <AXButton
                            propsLabel="Add"
                            propsStartIcon={<Icon name='plus' size={20} />}
                            propsSize="sm"
                            propsClassName="ax-bg-primary ax-text-white ax-rounded-md ax-ps-1"
                            onClick={handleAddClick}
                        />
                    }
                </div>

                {/* Conditionally render Add form at the top */}
                {viewMode === SETTINGS_ITEM_VIEW_MODE.create && (
                    <AddOrEdit
                        propsViewMode={viewMode}
                        propsHandleCancel={handleCancel}
                    />
                )}

                {/* Main Content Area / List View */}
                <div className="ax-flex ax-flex-col ax-gap-4">

                    {filteredQuickLinks.length > 0 ? (
                        filteredQuickLinks.map((item: I_QuickLinks) => (
                            <React.Fragment key={item.id}>

                                {/* Display Card */}
                                <AXCard
                                    propsSize="md"
                                    propsClassName='ax-shadow-sm ax-border ax-border-gray-200 ax-rounded-xl ax-bg-white ax-transition-all'
                                    propsHeaderClassName="ax-border-b ax-border-gray-200 ax-px-4 ax-py-3 ax-bg-gray-50 ax-rounded-t-xl"
                                    propsBodyClassName="ax-px-4 ax-py-4"
                                    propsFooterClassName="ax-border-t ax-border-gray-200 ax-px-4 ax-py-3"

                                    propsHeader={
                                        <div className="ax-flex ax-items-center ax-justify-between ax-w-full">
                                            <h5 className="ax-font-semibold ax-text-lg ax-m-0 ax-text-gray-800">
                                                {item.title}
                                            </h5>
                                        </div>
                                    }

                                    propsBody={
                                        <div className="ax-flex ax-flex-col ax-gap-2">

                                            <div className="ax-text-sm ax-m-0">
                                                <a
                                                    href={item.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="ax-text-primary hover:ax-underline ax-break-all"
                                                >
                                                    {item.url}
                                                </a>
                                            </div>

                                            <div className="ax-text-xs ax-text-gray-500 ax-mt-2">
                                                <span className="ax-font-semibold">
                                                    Modified by:
                                                </span>{' '}
                                                {item.modifier?.first_name} {item.modifier?.last_name}
                                                {' | '}
                                                {formatDateToString(item.modified_at, 'datetime')}
                                            </div>

                                            <div className="ax-text-xs ax-text-gray-500 ax-mt-2">
                                                <span className="ax-font-semibold">
                                                    Archived:
                                                </span>{' '}
                                                {item.is_archived
                                                    ? SELECT_YES_NO_OPTIONS.Yes
                                                    : SELECT_YES_NO_OPTIONS.No}
                                            </div>

                                        </div>
                                    }

                                    propsFooter={
                                        <div className="ax-flex ax-items-center ax-gap-2 ax-justify-end ax-w-full">

                                            {permitUpdate &&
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
                                            }

                                            {permitDelete &&
                                                <AXButton
                                                    propsLabel="Delete"
                                                    propsSize="sm"
                                                    propsClassName="ax-bg-red-50 ax-text-red-danger hover:ax-bg-red-100 ax-rounded-lg ax-px-3 ax-py-1"
                                                    onClick={() => handleDelete(item.id)}
                                                />
                                            }

                                        </div>
                                    }
                                />

                                {/* Conditionally render Edit form immediately below the card */}
                                {viewMode === SETTINGS_ITEM_VIEW_MODE.update &&
                                    editItemId === item.id && (
                                        <div className="ax-pl-6 ax-border-l-2 ax-border-primary ax-ml-4 ax-my-2">
                                            <AddOrEdit
                                                propsViewMode={viewMode}
                                                propsItemData={item}
                                                propsHandleCancel={handleCancel}
                                            />
                                        </div>
                                    )
                                }

                            </React.Fragment>
                        ))
                    ) : (
                        <AXNoResults />
                    )}

                </div>
            </div>
        </>
    );
}