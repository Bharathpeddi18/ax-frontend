import { useState } from 'react';

import AXButton from '@/ax-reusable-components/ax-button/ax-button';
import AXCard from '@/ax-reusable-components/ax-card/ax-card';
import AXInputText from '@/ax-reusable-components/ax-input/ax-input-text/ax-input-text';
import AXInputSelect from '@/ax-reusable-components/ax-input/ax-input-select/ax-input-select';
import AxModalPopover from '@/ax-reusable-components/ax-modal-popover/ax-modal-popover';
import { SELECT_DROPDOWN_YES_NO_OPTIONS, SELECT_YES_NO_OPTIONS, SETTINGS_ITEM_VIEW_MODE } from '../../../../../global-config';
import { createQuickLinks, updateQuickLinks } from './services';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';

interface AddOrEditProps {
    propsItemData?: any
    propsViewMode: string
    propsHandleCancel: any
}

interface I_QuickLinksForm {
    title: string
    url: string
    is_archived: boolean
}

export default function AddOrEdit({ propsItemData, propsViewMode, propsHandleCancel }: AddOrEditProps) {

    // region tanStack
    const queryClient = useQueryClient();

    const mutationCreate = useMutation({
        mutationFn: ({ data }: { data: I_QuickLinksForm }) => createQuickLinks(data),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [KEYS_CACHE_TAN_STACK.QUICK_LINKS.ALL]
            });
            propsHandleCancel();
        },
        onError: (error) => {
            console.log('Unable to create Quick Links:');
            console.log(error.message);
        }
    });

    const mutationUpdate = useMutation({
        mutationFn: ({ id, data }: { id: string, data: I_QuickLinksForm }) => updateQuickLinks(id, data),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [KEYS_CACHE_TAN_STACK.QUICK_LINKS.ALL]
            });
            propsHandleCancel();
        },
        onError: (error) => {
            console.log('Unable to update Quick Links:');
            console.log(error.message);
        }
    });

    const [formData, setFormData] = useState<I_QuickLinksForm>({
        title: propsItemData ? propsItemData.title : '',
        url: propsItemData ? propsItemData.url : '',
        is_archived: propsItemData ? propsItemData.is_archived : false
    });

    const [formErrorData, setFormErrorData] = useState({
        title: false,
        url: false,
        is_archived: false
    });

    function validateForm() {
        let validationState = true;

        setFormErrorData({
            title: false,
            url: false,
            is_archived: false
        });

        if (formData.title.trim() === '') {
            setFormErrorData(prev => ({ ...prev, title: true }));
            validationState = false;
        }

        if (formData.url.trim() === '') {
            setFormErrorData(prev => ({ ...prev, url: true }));
            validationState = false;
        } else {
            try {
                const parsedUrl = new URL(formData.url.trim());

                if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
                    throw new Error('Invalid URL protocol');
                }
            } catch {
                setFormErrorData(prev => ({ ...prev, url: true }));
                validationState = false;
            }
        }

        return validationState;
    }

    async function handleSaveUpdate() {
        if (!validateForm()) return;

        const object: I_QuickLinksForm = {
            title: formData.title.trim(),
            url: formData.url.trim(),
            is_archived: formData.is_archived,
        };

        if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.create) {
            mutationCreate.mutate({ data: object });
        }

        if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.update) {
            mutationUpdate.mutate({
                id: propsItemData.id,
                data: object
            });
        }
    }

    const isSubmitting = mutationCreate.isPending || mutationUpdate.isPending;

    return (
        <AxModalPopover
            propsSize="lg"
            propsOpen={true}
            propsOnClose={propsHandleCancel}
        >
            <AXCard
                propsSize="lg"
                propsClassName="ax-bg-transparent ax-border-none"
                propsHeaderClassName="ax-border-b ax-border-gray-200 ax-px-4 ax-py-3"
                propsBodyClassName="ax-p-4"
                propsFooterClassName="ax-border-t ax-border-gray-200 ax-px-4 ax-py-3"

                propsHeader={
                    <h4 className="ax-font-semibold ax-text-lg ax-m-0 ax-text-gray-800">
                        {propsViewMode === SETTINGS_ITEM_VIEW_MODE.update
                            ? 'Edit Quick Link'
                            : 'Add Quick Link'}
                    </h4>
                }

                propsBody={
                    <div className="ax-flex ax-flex-col ax-gap-4">

                        <AXInputText
                            propsLabel="Title"
                            propsMandatory
                            propsPlaceholder="Enter Quick Link Title"
                            propsValue={formData.title}
                            propsOnChange={(e) => {
                                setFormData(prev => ({ ...prev, title: e.target.value }));
                                setFormErrorData(prev => ({ ...prev, title: false }));
                            }}
                            propsHasError={formErrorData.title}
                        />

                        <AXInputText
                            propsLabel="URL"
                            propsMandatory
                            propsPlaceholder="https://example.com"
                            propsValue={formData.url}
                            propsOnChange={(e) => {
                                setFormData(prev => ({ ...prev, url: e.target.value }));
                                setFormErrorData(prev => ({ ...prev, url: false }));
                            }}
                            propsHasError={formErrorData.url}
                        />

                        <div className="ax-flex ax-flex-col md:ax-flex-row ax-gap-4">
                            <div className="ax-flex-1">
                                <AXInputSelect
                                    propsLabel="Is Archived"
                                    propsOptions={SELECT_DROPDOWN_YES_NO_OPTIONS}
                                    propsValue={formData.is_archived
                                        ? SELECT_YES_NO_OPTIONS.Yes
                                        : SELECT_YES_NO_OPTIONS.No}
                                    propsOnChange={(v) => setFormData(prev => ({
                                        ...prev,
                                        is_archived: v === SELECT_YES_NO_OPTIONS.Yes
                                    }))}
                                />
                            </div>
                        </div>

                    </div>
                }

                propsFooter={
                    <div className="ax-flex ax-items-center ax-gap-3 ax-justify-end ax-w-full">

                        <AXButton
                            propsLabel="Cancel"
                            propsSize="md"
                            propsClassName="ax-bg-gray-100 ax-text-gray-700 hover:ax-bg-gray-200 ax-rounded-lg ax-px-4"
                            onClick={propsHandleCancel}
                            propsDisabled={isSubmitting}
                        />

                        <AXButton
                            propsLabel={isSubmitting
                                ? 'Please wait...'
                                : propsViewMode === SETTINGS_ITEM_VIEW_MODE.create
                                    ? 'Save'
                                    : 'Update'}
                            propsSize="md"
                            propsClassName="ax-bg-primary ax-text-white hover:ax-opacity-90 ax-rounded-lg ax-px-4"
                            onClick={handleSaveUpdate}
                            propsDisabled={isSubmitting}
                        />

                    </div>
                }
            />
        </AxModalPopover>
    );
}