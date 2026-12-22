import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import Icon from '@/assets/icons'
import AXButton from '@/ax-reusable-components/ax-button/ax-button'
import AXPopover from '@/ax-reusable-components/ax-popover/ax-popover'
import { sUserLogout } from '@/components/login/service'
import { userContext } from '@/contexts/user-context'
import AXCard from '@/ax-reusable-components/ax-card/ax-card'
import AXBadge from '@/ax-reusable-components/ax-mini-components/ax-badge/ax-badge'


export default function HeaderProfile() {
  const { userData, setUserData } = useContext(userContext)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const initials = `${userData?.first_name[0] ?? ""}${userData?.last_name?.[0] ?? ''}`.toUpperCase();


  const handleLogout = async () => {
    try {
      setIsLoading(true)
      
      await sUserLogout()
      
      setIsOpen(false)
      queryClient.clear()
      setUserData(null)

      navigate('/login')

    } catch (error) {
      console.error('Logout failed:', error)
    } finally {
      setIsLoading(false)
    }
  };

  return (
      <AXPopover
        propsSize="sm"
        propsIsControlled
        propsIsOpen={isOpen}
        propsOnOpenChange={setIsOpen}
        propsContentClassName="ax-p-0 ax-shadow-xl ax-bg-glass"
        propsTrigger={
          <AXButton
            propsLabel={initials}
            propsLabelClassName="ax-font-bold ax-text-lg"
            propsSize="md"
            propsClassName="ax-px-2 ax-bg-primary-light ax-text-primary ax-rounded-full"
            onClick={() => setIsOpen((prev) => !prev)}
          />
      }
      propsContent={
        <>
          <AXCard
            propsSize='md'
            propsClassName="ax-bg-transparent"
            propsBodyClassName='ax-flex ax-flex-col ax-gap-3'
            propsBody={
              <>
              <div className="ax-flex ax-items-center ax-gap-3">
                <span className='ax-rounded-full ax-p-2 ax-bg-primary ax-text-white'>
                  <Icon name="person" size={28} />
                </span>
                <div className="ax-flex ax-flex-col">
                  <span className="ax-font-semibold ax-text-gray-900 ax-truncate">
                    {userData?.first_name}  {userData?.last_name}
                  </span>
                  {userData?.group?.title && (
                    <span className="ax-text-gray-600 ax-truncate">
                      {userData.group.title}
                    </span>
                  )}
                </div>
              </div>
              <div className="ax-px-2 ax-text-md ax-flex ax-items-center ax-gap-2 ax-text-gray-600 ax-min-w-0">
                <Icon name="envelope" size={16} className="ax-text-primary ax-mt-1" />
                <span className="ax-truncate">{userData?.email || '-'}</span>
              </div>
              <div className="ax-px-2 ax-flex ax-items-center ax-gap-2 ax-text-gray-600">
                <Icon name="telephone" size={16} className="ax-text-primary ax-font-bold" />
                <span>{userData?.mobile_number || '-'}</span>
              </div>
              </>
            }
            propsFooter={
              <AXButton
                propsLabel={isLoading ? 'Logging out...' : 'Logout'}
                propsStartIcon={<Icon name="box-arrow-right" size={15} />}
                propsSize="sm"
                propsLoading={isLoading}
                propsDisabled={isLoading}
                propsClassName="ax-w-full ax-bg-primary ax-text-white ax-gap-2 ax-rounded-md hover:ax-opacity-90"
                onClick={handleLogout}
             />
            }
          />
        </>
      }
    />
  );
}
