import { useState } from 'react';

import AXButton from '@/ax-reusable-components/ax-button/ax-button';
import AXCard from '@/ax-reusable-components/ax-card/ax-card';
import AXInputText from '@/ax-reusable-components/ax-input/ax-input-text/ax-input-text';
import AXInputSelect from '@/ax-reusable-components/ax-input/ax-input-select/ax-input-select';
import AxModalPopover from '@/ax-reusable-components/ax-modal-popover/ax-modal-popover';
import { SELECT_DROPDOWN_YES_NO_OPTIONS, SELECT_YES_NO_OPTIONS, SETTINGS_ITEM_VIEW_MODE } from '../../../../../global-config';
import { I_PointOfContacts } from './types';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { createPointOfContacts, updatePointOfContacts } from './services';

interface AddOrEditProps {
    propsItemData?: I_PointOfContacts
    propsViewMode: string
    propsHandleCancel: () => void
}

interface I_PointOfContactsForm {
    user_id: string
    description: string
    is_archived: boolean
}

export default function AddOrEdit({ propsItemData, propsViewMode, propsHandleCancel }: AddOrEditProps) {

    // region tanStack
    const queryClient = useQueryClient();

    const mutationCreate = useMutation({
        mutationFn: ({ data }: { data: I_PointOfContactsForm }) => createPointOfContacts(data),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [KEYS_CACHE_TAN_STACK.POINT_OF_CONTACTS.ALL]
            });
            propsHandleCancel();
        },
        onError: (error) => {
            console.log('Unable to create Point of Contact:');
            console.log(error.message);
        }
    });

    const mutationUpdate = useMutation({
        mutationFn: ({ id, data }: { id: string, data: I_PointOfContactsForm }) => updatePointOfContacts(id, data),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [KEYS_CACHE_TAN_STACK.POINT_OF_CONTACTS.ALL]
            });
            propsHandleCancel();
        },
        onError: (error) => {
            console.log('Unable to update Point of Contact:');
            console.log(error.message);
        }
    });


    const [formData, setFormData] = useState<I_PointOfContactsForm>({
        user_id: propsItemData ? propsItemData.user_id : '',
        description: propsItemData ? propsItemData.description : '',
        is_archived: propsItemData ? propsItemData.is_archived : false
    });

    const [formErrorData, setFormErrorData] = useState({
        user_id: false,
        description: false,
        is_archived: false
    });

    function validateForm() {
        let validationState = true;

        setFormErrorData({
            user_id: false,
            description: false,
            is_archived: false
        });

        if (formData.user_id.trim() === '') {
            setFormErrorData(prev => ({ ...prev, point_of_contact: true }));
            validationState = false;
        }

        if (formData.description.trim() === '') {
            setFormErrorData(prev => ({ ...prev, description: true }));
            validationState = false;
        }

        return validationState;
    }

    function handleSaveUpdate() {
        if (!validateForm()) return;

        const object: I_PointOfContactsForm = {
            user_id: formData.user_id.trim(),
            description: formData.description.trim(),
            is_archived: formData.is_archived,
        };
        
        if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.create) {
            mutationCreate.mutate({ data: object });
        }

        if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.update && propsItemData?.id) {
            mutationUpdate.mutate({
                id: propsItemData.id,
                data: object
            });
        }
    }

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
                            ? 'Edit Point of Contact'
                            : 'Add Point of Contact'}
                    </h4>
                }

                propsBody={
                    <div className="ax-flex ax-flex-col ax-gap-4">

                        <AXInputText
                            propsLabel="Point of Contact"
                            propsMandatory
                            propsPlaceholder="Enter Point of Contact"
                            propsValue={formData.user_id}
                            propsOnChange={(e) => {
                                setFormData(prev => ({ ...prev, user_id: e.target.value }));
                                setFormErrorData(prev => ({ ...prev, user_id: false }));
                            }}
                            propsHasError={formErrorData.user_id}
                        />

                        <AXInputText
                            propsLabel="Description"
                            propsMandatory
                            propsPlaceholder="Enter Description"
                            propsValue={formData.description}
                            propsOnChange={(e) => {
                                setFormData(prev => ({ ...prev, description: e.target.value }));
                                setFormErrorData(prev => ({ ...prev, description: false }));
                            }}
                            propsHasError={formErrorData.description}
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
                        />

                        <AXButton
                            propsLabel={propsViewMode === SETTINGS_ITEM_VIEW_MODE.create
                                ? 'Save'
                                : 'Update'}
                            propsSize="md"
                            propsClassName="ax-bg-primary ax-text-white hover:ax-opacity-90 ax-rounded-lg ax-px-4"
                            onClick={handleSaveUpdate}
                        />

                    </div>
                }
            />
        </AxModalPopover>
    );
}
