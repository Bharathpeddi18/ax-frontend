import { useEffect, useState } from "react"
import { I_Permission } from "./types"
import { getPermissionAll } from "./services"
import AXPageLoader from "@/reusables/ax-page-loader/ax-page-loader"
import AXCard from "@/reusables/ax-card/ax-card"
import AXNoResults from "@/reusables/ax-no-results/ax-no-results"

// region Main Component
export default function SettingsPermissions() {
    const [permissionAllData, setPermissionAllData] = useState<I_Permission[]>([])
    const [isPageLoading, setIsPageLoading] = useState(false)

    useEffect(() => {
        async function fetchGroups() {
          try {
            setIsPageLoading(true)
            const resPermissionsData = await getPermissionAll()
            setPermissionAllData(resPermissionsData)
          }
          catch(error:any) {

            console.log('Unable to fetch permissions:')
            console.log(error.message)

          } finally {
            setIsPageLoading(false)
          }
        }
        fetchGroups()
      }, [])

    return (
        <>
            {isPageLoading ? <AXPageLoader /> : ''}
            <div className="ax-flex ax-flex-col ax-gap-3">
                <div className="ax-flex ax-flex-wrap ax-items-center ax-justify-between ax-gap-2">
                    <h3 className="ax-text-lg ax-font-semibold ax-text-primary ax-m-0">Permissions</h3>
                </div>

                <div className="ax-flex ax-flex-col ax-gap-2 ax-mb-3">
                    {permissionAllData.length > 0 ? (
                        permissionAllData.map((item: I_Permission) => {

                            return (
                                <AXCard
                                    propsSize="sm"
                                    propsClassName="ax-shadow-sm ax-border ax-border-gray-200 ax-rounded-lg"
                                    propsBodyClassName="ax-p-3 sm:ax-py-2 sm:ax-px-3 md:ax-px-4"
                                    propsBody={
                                        <div className="ax-flex ax-flex-col sm:ax-flex-row sm:ax-items-center ax-justify-between ax-gap-3 lg:ax-gap-4">
                                            <div className="ax-flex ax-flex-col sm:ax-grid sm:ax-grid-cols-2 lg:ax-flex lg:ax-flex-row lg:ax-items-center ax-flex-1 ax-min-w-0 ax-gap-2 sm:ax-gap-3 lg:ax-gap-4">
                                                <div className="ax-flex ax-items-center ax-gap-2 lg:ax-flex-1 ax-min-w-0">
                                                    <div className="ax-flex ax-flex-col ax-min-w-0">
                                                        <span className="ax-text-sm ax-font-semibold ax-text-primary">Title/Code</span>
                                                        <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1" title={item.title}>{item.title}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    }
                                />
                            );
                        })
                    ) : (<AXNoResults />)}
                </div>
            </div>
        </>
    );
}