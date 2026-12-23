
import { useState } from 'react';

import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXInputText from '@/reusables/ax-input/ax-input-text/ax-input-text';
import AXInputSelect from '@/reusables/ax-input/ax-input-select/ax-input-select';
import AxModalPopover from '@/reusables/ax-modal-popover/ax-modal-popover';
import { SETTINGS_ITEM_VIEW_MODE } from '../../../global-config';
import {
    createPolicyMemosGuidelines,
    updatePolicyMemosGuidelines
} from './services';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { I_PolicyMemosAndGuidelines } from './types';

interface AddOrEditProps {
    propsItemData?: I_PolicyMemosAndGuidelines;
    propsParentId: string | null;
    propsViewMode: string;
    propsHandleCancel: () => void;
}

interface I_PolicyMemosGuidelinesForm {
    title: string;
    type: 'folder' | 'file';
    storage_key: string;
    parent_id: string | null;
    is_archived: boolean
}

const TYPE_OPTIONS = [
    { label: 'Folder', value: 'folder' },
    { label: 'File', value: 'file' }
];

export default function AddOrEdit({
    propsItemData,
    propsParentId,
    propsViewMode,
    propsHandleCancel
}: AddOrEditProps) {

    // region TanStack Query
    const queryClient = useQueryClient();

    const mutationCreate = useMutation({
        mutationFn: (data: I_PolicyMemosGuidelinesForm) =>
            createPolicyMemosGuidelines(data),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [KEYS_CACHE_TAN_STACK.POLICY_MEMOS_AND_GUIDELINES.ALL]
            });
            propsHandleCancel();
        },

        onError: (error) => {
            console.log('Unable to create Policy Memos & Guidelines:');
            console.log(error.message);
        }
    });

    const mutationUpdate = useMutation({
        mutationFn: ({
            id,
            data
        }: {
            id: string;
            data: I_PolicyMemosGuidelinesForm;
        }) => updatePolicyMemosGuidelines(id, data),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [KEYS_CACHE_TAN_STACK.POLICY_MEMOS_AND_GUIDELINES.ALL]
            });
            propsHandleCancel();
        },

        onError: (error) => {
            console.log('Unable to update Policy Memos & Guidelines:');
            console.log(error.message);
        }
    });

    // region State
    const [formData, setFormData] = useState<I_PolicyMemosGuidelinesForm>({
        title: propsItemData?.title ?? '',
        type: propsItemData?.type ?? 'folder',
        storage_key: propsItemData?.storage_key ?? '',
        parent_id: propsItemData?.parent_id ?? propsParentId,
        is_archived: propsItemData ? propsItemData.is_archived : false
    });

    const [formErrorData, setFormErrorData] = useState({
        title: false,
        storage_key: false
    });

    // region Validation
    function validateForm() {
        const isTitleValid = formData.title.trim() !== '';
        const isStorageKeyValid =
            formData.type === 'folder' || formData.storage_key.trim() !== '';

        setFormErrorData({
            title: !isTitleValid,
            storage_key: !isStorageKeyValid
        });

        return isTitleValid && isStorageKeyValid;
    }

    // region Save / Update
    function handleSaveUpdate() {
        if (!validateForm()) return;

        const object: I_PolicyMemosGuidelinesForm = {
            title: formData.title.trim(),
            type: formData.type,
            storage_key:
                formData.type === 'file' ? formData.storage_key.trim() : 'storage_key_folder',
            parent_id: propsItemData
                ? propsItemData.parent_id
                : propsParentId,
            is_archived: formData.is_archived
        };

        if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.create) {
            mutationCreate.mutate(object);
        }

        if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.update && propsItemData?.id) {
            mutationUpdate.mutate({
                id: propsItemData.id,
                data: object
            });
        }
    }

    const isSubmitting =
        mutationCreate.isPending || mutationUpdate.isPending;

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
                            ? 'Edit Policy Memo / Guideline'
                            : 'Add Policy Memo / Guideline'}
                    </h4>
                }

                propsBody={
                    <div className="ax-flex ax-flex-col ax-gap-4">

                        {/* Title */}
                        <AXInputText
                            propsLabel="Title"
                            propsMandatory
                            propsPlaceholder="Enter title"
                            propsValue={formData.title}
                            propsOnChange={(e) => {
                                setFormData(prev => ({
                                    ...prev,
                                    title: e.target.value
                                }));

                                setFormErrorData(prev => ({
                                    ...prev,
                                    title: false
                                }));
                            }}
                            propsHasError={formErrorData.title}
                        />

                        {/* Type */}
                        <AXInputSelect
                            propsLabel="Type"
                            propsOptions={TYPE_OPTIONS}
                            propsValue={formData.type}
                            propsOnChange={(value) => {
                                setFormData(prev => ({
                                    ...prev,
                                    type: value as 'folder' | 'file'
                                }));
                            }}
                        />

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
                            propsLabel={
                                isSubmitting
                                    ? 'Please wait...'
                                    : propsViewMode === SETTINGS_ITEM_VIEW_MODE.create
                                        ? 'Save'
                                        : 'Update'
                            }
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
