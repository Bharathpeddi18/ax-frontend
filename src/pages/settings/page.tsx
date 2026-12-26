import ContentManagement from '@/modules/content-management/content-management';
import './settings.css'

import Icon from '@/assets/icons';
import MetadataManagement from '@/modules/metadata-management/metadata-management';
import UserManagement from '@/modules/user-management/user-management';
import AXPageHeader from '@/reusables/ax-page-header/ax-page-header';
import AXTabsHorizontal from '@/reusables/ax-tabs-horizontal/ax-tabs-horizontal';
import ConfigurationManagement from '@/modules/configuration-management/configuration-management';

export const Settings = () => {
  const settingsTabs = [
    { id: 'content-management', label: 'Content Management', content: <ContentManagement /> },
    { id: 'metadata-management', label: 'Metadata Management', content: <MetadataManagement /> },
    { id: 'user-management', label: 'User Management', content: <UserManagement /> },
    { id: 'configuration-management', label: 'Configuration Management', content: <ConfigurationManagement /> }
  ];

  return (
    <>
      <AXPageHeader
        propsPageTitle="Settings"
        propsLeftContent={
          <div className="ax-flex ax-items-center ax-gap-1">
            <Icon name="gear-fill" size={20} className="ax-text-primary" />
            <h2 className="ax-text-lg ax-font-semibold ax-text-primary" tabIndex={0}>
              Settings
            </h2>
          </div>
        }
      />
      <main className="ax-container ax-page-settings ax-mt-3 ax-mb-0">
        <AXTabsHorizontal
          propsTabs={settingsTabs}
          propsTabsListClassName="ax-px-3 ax-py-2 ax-bg-surface ax-rounded-xl ax-shadow-md"
          propsTabClassName='ax-rounded-lg'
          propsContentClassName='ax-py-3'
        />
      </main>
    </>
  );
}
