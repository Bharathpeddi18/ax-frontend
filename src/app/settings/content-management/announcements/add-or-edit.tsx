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
    SETTINGS_ITEM_VIEW_MODE
} from '../../../../../global-config';

import { createAnnouncement, updateAnnouncement } from './services';
import { formatDate } from '@/global-functions';
import { I_Announcement } from './types';
import { randomUUID } from 'crypto';

interface AddOrEditProps {
    initialData?: any
    viewMode: string
    setViewMode: any
    setEditingId: any
    fetchAnnouncements: any
}

export default function AddOrEdit({
    initialData,
    viewMode,
    setViewMode,
    setEditingId
}: AddOrEditProps) {

    const [title, setTitle] = useState(initialData?.title ?? '')
    const [description, setDescription] = useState<string>(initialData?.description ?? '')
    const [expiryDate, setExpiryDate] = useState<string>(initialData?.expiry_date ?? '')
    const [isArchived, setIsArchived] = useState<string>(initialData?.is_archived ?? '')
    const [errorMessage,setErrorMessage] = useState<string>('')

    function handleCancel(){
        setViewMode(SETTINGS_ITEM_VIEW_MODE.show);
        setEditingId(null);
    }

    function handleSave(){
        setErrorMessage('');

        const plainDescription = description
            .replace(/<[^>]*>/g, '')
            .replace(/&nbsp;/g, ' ')
            .trim();

        if (!title.trim()) {
            setErrorMessage('Title is required.');
            return;
        }

        if (!plainDescription) {
            setErrorMessage('Description is required.');
            return;
        }

        if (!expiryDate) {
            setErrorMessage('Expiry date is required.');
            return;
        }

        if (Number.isNaN(new Date(expiryDate).getTime())) {
            setErrorMessage('Please enter a valid expiry date.');
            return;
        }

        if (formatDate(expiryDate) < formatDate(new Date())) {
            setErrorMessage('Expiry date cannot be in the past.');
            return;
        }

        if (isArchived === '' || isArchived == null) {
            setErrorMessage('Please select Is Archived.');
            return;
        }

        const object:I_Announcement = {
            id: crypto.randomUUID(),
            title: title,
            description: description,
            expiry_date: new Date(),
            is_archived: isArchived === 'yes' ? true : false,
            created_by: '00000000-0000-4000-8000-000000000001',
            created_at: new Date(),
            modified_by: '00000000-0000-4000-8000-000000000001',
            modified_at: new Date()
        }

        createAnnouncement(object)
    }
    
    return (
        <AxModalPopover
            propsSize="lg"
            propsOpen={true}
            propsOnClose={handleCancel}
        >
            <AXCard
                propsSize="lg"
                propsClassName="ax-bg-transparent ax-border-none"
                propsHeaderClassName="ax-border-b ax-border-gray-200 ax-px-4 ax-py-3"
                propsBodyClassName="ax-p-4"
                propsFooterClassName="ax-border-t ax-border-gray-200 ax-px-4 ax-py-3"
                propsHeader={
                    <h4 className="ax-font-semibold ax-text-lg ax-m-0 ax-text-gray-800">
                        {viewMode === SETTINGS_ITEM_VIEW_MODE.edit ? 'Edit Announcement' : 'Add Announcement'}
                    </h4>
                }
                propsBody={
                    <div className="ax-flex ax-flex-col ax-gap-4">
                        <AXInputText
                            id="title"
                            propsLabel="Title"
                            propsMandatory
                            propsPlaceholder="Enter announcement title"
                            propsValue={title}
                            propsOnChange={(e) =>setTitle(e.target.value)}
                        />

                        <AXInputRichText
                            propsLabel="Description"
                            propsMandatory
                            propsPlaceholder="Enter detailed description"
                            propsValue={description}
                            propsOnChange={(e) =>setDescription(e)}
                        />

                        <div className="ax-flex ax-flex-col md:ax-flex-row ax-gap-4">

                            <div className="ax-flex-1">
                                <AXInputDate
                                    propsId="expiryDate"
                                    propsLabel="Expiry Date"
                                    propsMandatory
                                    propsValue={expiryDate}
                                    propsMinDate={String(new Date())}
                                    propsOnChange={(e) =>setExpiryDate(e.target.value)}
                                />
                            </div>

                            <div className="ax-flex-1">
                                <AXInputSelect
                                    propsLabel="Is Archived"
                                    propsOptions={SELECT_YES_NO_OPTIONS}
                                    propsValue={isArchived}
                                    propsOnChange={(e) =>setIsArchived(e)}
                                />
                            </div>
                        </div>
                    </div>
                }
                propsFooter={
                    <div className="ax-flex ax-items-center ax-gap-3 ax-justify-end ax-w-full">
                        {errorMessage && (
                            <div className="ax-text-red-600 ax-text-sm">
                                {errorMessage}
                            </div>
                        )}
                        <AXButton
                            propsLabel="Cancel"
                            propsSize="md"
                            propsClassName="ax-bg-gray-100 ax-text-gray-700 hover:ax-bg-gray-200 ax-rounded-lg ax-px-4"
                            onClick={handleCancel}
                        />
                        <AXButton
                            propsLabel='Ok'
                            propsSize="md"
                            propsClassName="ax-bg-primary ax-text-white hover:ax-opacity-90 ax-rounded-lg ax-px-4"
                            onClick={handleSave}
                        />
                    </div>
                }
            />
        </AxModalPopover>
    );
}