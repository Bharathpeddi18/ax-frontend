'use client';

import { useState, useEffect, Dispatch, SetStateAction, useContext } from 'react';

import AXButton from '@/ax-reusable-components/ax-button/ax-button';
import AXCard from '@/ax-reusable-components/ax-card/ax-card';
import AXInputText from '@/ax-reusable-components/ax-input/ax-input-text/ax-input-text';
import AXInputRichText from '@/ax-reusable-components/ax-input/ax-input-rich-text/ax-input-rich-text';
import AXInputDate from '@/ax-reusable-components/ax-input/ax-input-date/ax-input-date';
import AXInputSelect from '@/ax-reusable-components/ax-input/ax-input-select/ax-input-select';
import AxModalPopover from '@/ax-reusable-components/ax-modal-popover/ax-modal-popover';
import { SELECT_DROPDOWN_YES_NO_OPTIONS, SELECT_YES_NO_OPTIONS, SETTINGS_ITEM_VIEW_MODE } from '../../../../../global-config';
import { formatDateToString, formatStringToDate } from '@/global-functions';
import { createAnnouncement, updateAnnouncement } from './services';
import { I_Announcement } from './types';
import { userContext } from '@/contexts/user-context';

interface AddOrEditProps {
    propsItemData?: any
    propsViewMode: string
    propsHandleCancel: any
    propsFetchAnnouncements: any
}

interface I_AnnouncementForm {
    title: string
    description: string
    expiryDate: Date
    isArchived: boolean
}

export default function AddOrEdit({ propsItemData, propsViewMode, propsHandleCancel, propsFetchAnnouncements }: AddOrEditProps) {
    const {userData} = useContext(userContext);

    const [formData, setFormData] = useState<I_AnnouncementForm>({
        title: propsItemData ? propsItemData.title : '',
        description: propsItemData ? propsItemData.description : '',
        expiryDate: propsItemData ? propsItemData.expiry_date : new Date(),
        isArchived: propsItemData ? propsItemData.is_archived : false
    })

    const [formErrorData, setFormErrorData] = useState({
        title: false,
        description: false,
        expiryDate: false,
        isArchived: false
    })

    function validateForm(){
        let returnValidation = true

        if(formData.title.trim() === ''){
            setFormErrorData(prev => ({...prev,title: true}))
            returnValidation = false
        }
        if(formData.description.trim() === '<p></p>'){
            setFormErrorData(prev => ({...prev,description: true}))
            returnValidation = false
        }
        if(formData.expiryDate < new Date()){
            setFormErrorData(prev => ({...prev,expiryDate: true}))
            returnValidation = false
        }

        return returnValidation
    }

    async function handleSaveUpdate() {
        if(!validateForm()) return

        const objectCreate: Omit<I_Announcement, 'id'> = {
            title: formData.title,
            description: formData.description,
            expiry_date: formData.expiryDate,
            is_archived: formData.isArchived,
            created_by: userData?.id ?? '',
            created_at: new Date(),
            modified_by: userData?.id ?? '',
            modified_at: new Date()
        }

        const objectUpdate: Omit<I_Announcement, 'id' | 'created_at' | 'created_by'> = {
            title: formData.title,
            description: formData.description,
            expiry_date: formData.expiryDate,
            is_archived: formData.isArchived,
            modified_by: userData?.id ?? '',
            modified_at: new Date()
        }

        if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.create) {
            await createAnnouncement(objectCreate)
        }
        if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.update) {
            await updateAnnouncement(propsItemData.id, objectUpdate)
        }
        propsHandleCancel()
        await propsFetchAnnouncements()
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
                        {propsViewMode === SETTINGS_ITEM_VIEW_MODE.update ? 'Edit Announcement' : 'Add Announcement'}
                    </h4>
                }
                propsBody={
                    <div className="ax-flex ax-flex-col ax-gap-4">
                        <AXInputText
                            propsId="title"
                            propsLabel="Title"
                            propsMandatory
                            propsPlaceholder="Enter announcement title"
                            propsValue={formData.title}
                            propsOnChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                            propsHasError={formErrorData.title}
                        />

                        <AXInputRichText
                            propsLabel="Description"
                            propsMandatory
                            propsPlaceholder="Enter detailed description"
                            propsValue={formData.description}
                            propsOnChange={(v) => setFormData(prev => ({ ...prev, description: v }))}
                            propsHasError={formErrorData.description}
                        />

                        <div className="ax-flex ax-flex-col md:ax-flex-row ax-gap-4">

                            <div className="ax-flex-1">
                                <AXInputDate
                                    propsId="expiryDate"
                                    propsLabel="Expiry Date"
                                    propsMandatory
                                    propsValue={formatDateToString(formData.expiryDate, 'input')}
                                    propsMinDate={formatDateToString(new Date(), 'input')}
                                    propsOnChange={(e) => setFormData(prev => ({ ...prev, expiryDate: formatStringToDate(e.target.value) }))}
                                    propsHasError={formErrorData.expiryDate}
                                />
                            </div>

                            <div className="ax-flex-1">
                                <AXInputSelect
                                    propsLabel="Is Archived"
                                    propsOptions={SELECT_DROPDOWN_YES_NO_OPTIONS}
                                    propsValue={formData.isArchived ? SELECT_YES_NO_OPTIONS.Yes : SELECT_YES_NO_OPTIONS.No}
                                    propsOnChange={(v) => setFormData(prev => ({ ...prev, isArchived: v === SELECT_YES_NO_OPTIONS.Yes ? true : false }))}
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
                            propsLabel={propsViewMode === SETTINGS_ITEM_VIEW_MODE.create ? 'Save' : 'Update'}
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