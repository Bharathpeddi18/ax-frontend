import HeaderProfile from "@/components/header-profile/header-profile";
import HeaderNotifications from "@/components/notifications/header-notifications";

// region Main Component
export const Header = () => {
  return (
    <header className="ax-header">
      <div className="ax-header-right">
          <HeaderNotifications />
          <HeaderProfile />
      </div>
    </header>
  );
};

export default Header;