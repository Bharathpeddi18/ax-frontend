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

    function handleCancel(){
        setViewMode(SETTINGS_ITEM_VIEW_MODE.show);
        setEditingId(null);
    }

    function handleSave(){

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
                                    propsValue={String(expiryDate)}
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