import { useState } from 'react';

import AXButton from '@/ax-reusable-components/ax-button/ax-button';
import AXCard from '@/ax-reusable-components/ax-card/ax-card';
import AXInputText from '@/ax-reusable-components/ax-input/ax-input-text/ax-input-text';
import AXInputRichText from '@/ax-reusable-components/ax-input/ax-input-rich-text/ax-input-rich-text';
import AXInputDate from '@/ax-reusable-components/ax-input/ax-input-date/ax-input-date';
import AXInputSelect from '@/ax-reusable-components/ax-input/ax-input-select/ax-input-select';
import AxModalPopover from '@/ax-reusable-components/ax-modal-popover/ax-modal-popover';
import { SELECT_DROPDOWN_YES_NO_OPTIONS, SELECT_YES_NO_OPTIONS, SETTINGS_ITEM_VIEW_MODE } from '../../../../../global-config';
import { formatDateToString, formatStringToDate } from '@/global';
import { createAnnouncement, updateAnnouncement } from './services';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { I_Announcement } from './types';

interface AddOrEditProps {
    propsItemData?: any
    propsViewMode: string
    propsHandleCancel: any
}

interface I_AnnouncementForm {
    title: string
    description: string
    expiry_date: Date
    is_archived: boolean
}

export default function AddOrEdit({ propsItemData, propsViewMode, propsHandleCancel }: AddOrEditProps) {

    // region tanStack
    const queryClient  = useQueryClient()
    const mutationCreate = useMutation({
        mutationFn: ({data}:{data: I_AnnouncementForm})=> createAnnouncement(data),
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ['announcements']})
            propsHandleCancel()
        },
        onError: (error) => {
            console.log('Unable to create announcement:')
            console.log(error.message)
        }
    })

    const mutationUpdate = useMutation({
        mutationFn: ({id,data}:{id:string,data: I_AnnouncementForm})=> updateAnnouncement(id, data),
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ['announcements']})
            propsHandleCancel()
        },
        onError: (error) => {
            console.log('Unable to update announcement:')
            console.log(error.message)
        }
    })

    const [formData, setFormData] = useState<I_AnnouncementForm>({
        title: propsItemData ? propsItemData.title : '',
        description: propsItemData ? propsItemData.description : '',
        expiry_date: propsItemData ? new Date(propsItemData.expiry_date) : new Date(),
        is_archived: propsItemData ? propsItemData.is_archived : false
    })

    const [formErrorData, setFormErrorData] = useState({
        title: false,
        description: false,
        expiry_date: false,
        is_archived: false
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
        if(new Date(formData.expiry_date).getTime() < (new Date().setHours(0, 0, 0, 0))){
            setFormErrorData(prev => ({...prev,expiry_date: true}))
            returnValidation = false
        }

        return returnValidation
    }

    async function handleSaveUpdate() {
        if(!validateForm()) return

        const object: I_AnnouncementForm = {
            title: formData.title,
            description: formData.description,
            expiry_date: formData.expiry_date,
            is_archived: formData.is_archived,
        }

        if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.create) {
            mutationCreate.mutate({data: object})
        }
        if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.update) {
            mutationUpdate.mutate({id: propsItemData.id, data: object})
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
                                    propsValue={formatDateToString(formData.expiry_date, 'input')}
                                    propsMinDate={formatDateToString(new Date(), 'input')}
                                    propsOnChange={(e) => setFormData(prev => ({ ...prev, expiryDate: formatStringToDate(e.target.value) }))}
                                    propsHasError={formErrorData.expiry_date}
                                />
                            </div>

                            <div className="ax-flex-1">
                                <AXInputSelect
                                    propsLabel="Is Archived"
                                    propsOptions={SELECT_DROPDOWN_YES_NO_OPTIONS}
                                    propsValue={formData.is_archived ? SELECT_YES_NO_OPTIONS.Yes : SELECT_YES_NO_OPTIONS.No}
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