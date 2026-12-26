import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXInputFileUpload from '@/reusables/ax-input/ax-input-file/ax-input-file-upload';
import AXInputSelect from '@/reusables/ax-input/ax-input-select/ax-input-select';
import AXInputText from '@/reusables/ax-input/ax-input-text/ax-input-text';
import AxModalPopover from '@/reusables/ax-modal-popover/ax-modal-popover';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { deleteBlob, uploadBlob } from '@/services/blob';
import { SELECT_DROPDOWN_YES_NO_OPTIONS, SELECT_YES_NO_OPTIONS, SETTINGS_ITEM_VIEW_MODE } from '../../../global-config';
import { createPolicyMemosGuidelines, updatePolicyMemosGuidelines } from './services';
import { I_PolicyMemosAndGuidelines } from './types';

const ALLOWED_POLICY_FILE_EXTENSIONS = ['.pdf', '.docx', '.xlsx', '.pptx', '.png', '.jpg', '.jpeg', '.webp', '.gif'];

interface AddEditFileProps {
    propsItemData?: I_PolicyMemosAndGuidelines;
    propsParentId: string | null;
    propsViewMode: string;
    propsHandleCancel: () => void;
}

interface I_PolicyMemosFileForm {
    title: string;
    type: 'file';
    storage_key: string;
    parent_id: string | null;
    is_archived: boolean;
}

export default function AddOrEditFile({
    propsItemData,
    propsParentId,
    propsViewMode,
    propsHandleCancel
}: AddEditFileProps) {
    const isEditMode = propsViewMode === SETTINGS_ITEM_VIEW_MODE.update;

    // region TanStack Query
    const queryClient = useQueryClient();

    const mutationCreate = useMutation({
        mutationFn: async ({ file, basePayload }: { file: File; basePayload: Omit<I_PolicyMemosFileForm, 'storage_key'> }) => {
            const uploadedBlob = await uploadBlob(file);

            try {
                return await createPolicyMemosGuidelines({
                    ...basePayload,
                    storage_key: uploadedBlob.blobName
                });
            } catch (error) {
                // Clean up orphaned blob if DB record creation fails
                await deleteBlob(uploadedBlob.blobName).catch(() => undefined);
                throw error;
            }
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: [KEYS_CACHE_TAN_STACK.CONTENT_MANAGEMENT.POLICY_MEMO_AND_GUIDELINE.ALL] });
            propsHandleCancel();
        },
        onError: (error) => {
            setSubmitError(error.message || 'Unable to create file in Policy Memos & Guidelines');
        }
    });

    const mutationUpdate = useMutation({
        mutationFn: ({ id, data }: { id: string; data: I_PolicyMemosFileForm }) => updatePolicyMemosGuidelines(id, data),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: [KEYS_CACHE_TAN_STACK.CONTENT_MANAGEMENT.POLICY_MEMO_AND_GUIDELINE.ALL] });
            propsHandleCancel();
        },
        onError: (error) => {
            setSubmitError(error.message || 'Unable to update file in Policy Memos & Guidelines');
        }
    });

    // region State
    const [title, setTitle] = useState<string>(propsItemData?.title ?? '');
    const [isArchived, setIsArchived] = useState<boolean>(propsItemData ? propsItemData.is_archived : false);
    const [attachments, setAttachments] = useState<File[]>([]);
    const [formErrorData, setFormErrorData] = useState({ title: false, file: false });
    const [submitError, setSubmitError] = useState<string>('');

    // region Validation
    function validateForm() {
        const isTitleValid = !isEditMode || title.trim() !== '';
        const isFileValid = isEditMode || attachments.length > 0;

        setFormErrorData({
            title: !isTitleValid,
            file: !isFileValid
        });

        return isTitleValid && isFileValid;
    }

    // region Save / Update
    function handleSaveUpdate() {
        setSubmitError('');
        if (!validateForm()) return;

        if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.create && attachments[0]) {
            mutationCreate.mutate({
                file: attachments[0],
                basePayload: {
                    title: attachments[0].name,
                    type: 'file',
                    parent_id: propsParentId ?? null,
                    is_archived: isArchived
                }
            });
            return;
        }

        if (isEditMode && propsItemData?.id) {
            mutationUpdate.mutate({
                id: propsItemData.id,
                data: {
                    title: title.trim(),
                    type: 'file',
                    storage_key: propsItemData.storage_key ?? '',
                    parent_id: propsItemData.parent_id,
                    is_archived: isArchived
                }
            });
        }
    }

    const isSubmitting = mutationCreate.isPending || mutationUpdate.isPending;

    return (
        <AxModalPopover propsSize="lg" propsOpen={true} propsOnClose={propsHandleCancel}>
            <AXCard
                propsSize="lg"
                propsClassName="ax-bg-transparent ax-border-none"
                propsHeaderClassName="ax-border-b ax-border-gray-200 ax-px-4 ax-py-3"
                propsBodyClassName="ax-p-4"
                propsFooterClassName="ax-border-t ax-border-gray-200 ax-px-4 ax-py-3"
                propsHeader={
                    <h4 className="ax-font-semibold ax-text-lg ax-m-0 ax-text-primary">
                        {isEditMode ? 'Edit File' : 'Add File'}
                    </h4>
                }
                propsBody={
                    <div className="ax-flex ax-flex-col ax-gap-4">
                        {!isEditMode ? (
                            <div className="ax-flex ax-flex-col ax-gap-1">
                                <AXInputFileUpload
                                    propsLabel="File"
                                    propsMandatory
                                    propsAccept={ALLOWED_POLICY_FILE_EXTENSIONS}
                                    propsMaxFileSizeMB={10}
                                    propsMaxFiles={1}
                                    propsOnChange={(files) => {
                                        setAttachments(files);
                                        setFormErrorData({ title: false, file: false });
                                    }}
                                />
                                {formErrorData.file && (
                                    <span className="ax-text-xs ax-text-danger">Please select a file to upload.</span>
                                )}
                            </div>
                        ) : (
                            <AXInputText
                                propsLabel="Title"
                                propsMandatory
                                propsPlaceholder="Enter file title"
                                propsValue={title}
                                propsOnChange={(e) => {
                                    setTitle(e.target.value);
                                    setFormErrorData((prev) => ({ ...prev, title: false }));
                                }}
                                propsHasError={formErrorData.title}
                            />
                        )}

                        {submitError && (
                            <div className="ax-p-2 ax-rounded-md ax-bg-danger-light ax-text-danger ax-text-xs" role="alert">
                                {submitError}
                            </div>
                        )}

                        <AXInputSelect
                            propsLabel="Is Archived"
                            propsOptions={SELECT_DROPDOWN_YES_NO_OPTIONS}
                            propsValue={isArchived ? SELECT_YES_NO_OPTIONS.Yes : SELECT_YES_NO_OPTIONS.No}
                            propsOnChange={(v) => setIsArchived(v === SELECT_YES_NO_OPTIONS.Yes)}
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
                            propsLabel={isSubmitting ? 'Please wait...' : isEditMode ? 'Update' : 'Save'}
                            propsSize="md"
                            propsClassName="ax-bg-primary ax-text-light hover:ax-opacity-90 ax-rounded-lg ax-px-4"
                            onClick={handleSaveUpdate}
                            propsDisabled={isSubmitting}
                        />
                    </div>
                }
            />
        </AxModalPopover>
    );
}
