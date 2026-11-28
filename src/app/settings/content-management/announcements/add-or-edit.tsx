'use client';

import { useState, useEffect, Dispatch, SetStateAction } from 'react';

import AXButton from '@/ax-reusable-components/ax-button/ax-button';
import AXCard from '@/ax-reusable-components/ax-card/ax-card';
import AXInputText from '@/ax-reusable-components/ax-input/ax-input-text/ax-input-text';
import AXInputRichText from '@/ax-reusable-components/ax-input/ax-input-rich-text/ax-input-rich-text';
import AXInputDate from '@/ax-reusable-components/ax-input/ax-input-date/ax-input-date';
import AXInputSelect from '@/ax-reusable-components/ax-input/ax-input-select/ax-input-select';
import AxModalPopover from '@/ax-reusable-components/ax-modal-popover/ax-modal-popover';

import {
    SELECT_YES_NO_OPTIONS,
    SETTINGS_CONTENT_VIEW_MODES
} from '../../../../../global-config';

import { createAnnouncement } from './services';

interface AddOrEditProps {
    initialData?: any;
    viewMode: string;
    setViewMode: any;
    setEditingId: any;
}

const getInitialData = (): any => ({
    title: '',
    description: '',
    expiry_date: new Date(),
    is_archived: false
});

const formatInputDate = (value: Date | string): string => {
    const date = new Date(value);

    if (isNaN(date.getTime())) return '';

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

export default function AddOrEdit({
    initialData,
    viewMode,
    setViewMode,
    setEditingId
}: AddOrEditProps) {

    const [formData, setFormData] =
        useState<any>(getInitialData);

    const [minDate, setMinDate] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const isEdit = !!initialData?.id;

    useEffect(() => {
        setMinDate(formatInputDate(new Date()));
    }, []);

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title,
                description: initialData.description,
                expiry_date: new Date(initialData.expiry_date),
                is_archived: initialData.is_archived
            });
        } else {
            setFormData(getInitialData());
        }

        setErrorMessage('');
    }, [initialData]);

    const handleChange = <K extends keyof any,>(
        key: K,
        value: any[K]
    ) => {
        setFormData((prev:any) => ({
            ...prev,
            [key]: value
        }));
    };

    const handleCancel = () => {
        if (isSaving) return;

        setViewMode(SETTINGS_CONTENT_VIEW_MODES.list);
        setEditingId(null);
    };

    const handleSave = async () => {
        if (isSaving) return;

        setErrorMessage('');

        if (
            !formData.title.trim() ||
            !formData.description.trim() ||
            isNaN(formData.expiry_date.getTime())
        ) {
            setErrorMessage('Please fill in all mandatory fields.');
            return;
        }

        if (
            formatInputDate(formData.expiry_date) <
            formatInputDate(new Date())
        ) {
            setErrorMessage('Expiry date cannot be in the past.');
            return;
        }

        try {
            setIsSaving(true);

            const payload: any = {
                ...formData,
                title: formData.title.trim()
            };

            if (viewMode === SETTINGS_CONTENT_VIEW_MODES.add) {
                const result = await createAnnouncement(payload);

                console.log(result.message);

            } else {
                setErrorMessage('Update functionality is not implemented.');
                return;
            }

            // Close only after successful API response
            setViewMode(SETTINGS_CONTENT_VIEW_MODES.list);
            setEditingId(null);

        } catch (error: unknown) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : 'Something went wrong'
            );
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <AxModalPopover
            propsSize="lg"
            propsOpen={true}
            propsOnClose={handleCancel}
            propsCloseOnOutsideClick={!isSaving}
        >
            <AXCard
                propsSize="lg"
                propsClassName="ax-bg-transparent ax-border-none"

                propsHeader={
                    <h4 className="ax-font-semibold ax-text-lg ax-m-0 ax-text-gray-800">
                        {isEdit ? 'Edit Announcement' : 'Add Announcement'}
                    </h4>
                }

                propsHeaderClassName="ax-border-b ax-border-gray-200 ax-px-4 ax-py-3"

                propsBody={
                    <div className="ax-flex ax-flex-col ax-gap-4">

                        {errorMessage && (
                            <div
                                role="alert"
                                className="ax-text-red-600 ax-bg-red-50 ax-p-3 ax-rounded-md"
                            >
                                {errorMessage}
                            </div>
                        )}

                        <AXInputText
                            id="title"
                            propsLabel="Title"
                            propsMandatory
                            propsPlaceholder="Enter announcement title"
                            propsValue={formData.title}
                            propsOnChange={(e) =>
                                handleChange('title', e.target.value)
                            }
                        />

                        <AXInputRichText
                            propsLabel="Description"
                            propsMandatory
                            propsPlaceholder="Enter detailed description"
                            propsValue={formData.description}
                            propsOnChange={(value) =>
                                handleChange('description', value)
                            }
                        />

                        <div className="ax-flex ax-flex-col md:ax-flex-row ax-gap-4">

                            <div className="ax-flex-1">
                                <AXInputDate
                                    propsId="expiryDate"
                                    propsLabel="Expiry Date"
                                    propsMandatory
                                    propsValue={formatInputDate(
                                        formData.expiry_date
                                    )}
                                    propsMinDate={minDate}
                                    propsOnChange={(e) =>
                                        handleChange(
                                            'expiry_date',
                                            new Date(`${e.target.value}T23:59:59.999`)
                                        )
                                    }
                                />
                            </div>

                            <div className="ax-flex-1">
                                <AXInputSelect
                                    propsLabel="Is Archived"
                                    propsOptions={SELECT_YES_NO_OPTIONS}
                                    propsValue={
                                        formData.is_archived ? 'Yes' : 'No'
                                    }
                                    propsOnChange={(val) =>
                                        handleChange(
                                            'is_archived',
                                            val === 'Yes'
                                        )
                                    }
                                />
                            </div>

                        </div>
                    </div>
                }

                propsBodyClassName="ax-p-4"

                propsFooter={
                    <div className="ax-flex ax-items-center ax-gap-3 ax-justify-end ax-w-full">

                        <AXButton
                            propsLabel="Cancel"
                            propsSize="md"
                            propsClassName="ax-bg-gray-100 ax-text-gray-700 hover:ax-bg-gray-200 ax-rounded-lg ax-px-4"
                            onClick={handleCancel}
                        />

                        <AXButton
                            propsLabel={
                                isSaving
                                    ? 'Saving...'
                                    : isEdit
                                        ? 'Update'
                                        : 'Submit'
                            }
                            propsSize="md"
                            propsClassName="ax-bg-primary ax-text-white hover:ax-opacity-90 ax-rounded-lg ax-px-4"
                            onClick={handleSave}
                        />

                    </div>
                }

                propsFooterClassName="ax-border-t ax-border-gray-200 ax-px-4 ax-py-3"
            />
        </AxModalPopover>
    );
}