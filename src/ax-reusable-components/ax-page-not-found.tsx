import { useNavigate } from 'react-router-dom';
import Icon from '@/assets/icons';
import AXButton from '@/ax-reusable-components/ax-button/ax-button';
import AXCard from '@/ax-reusable-components/ax-card/ax-card';

export interface AXPageNotFoundProps {
  propsTitle?: string;
  propsMessage?: string;
  propsHomePath?: string;
  propsHomeLabel?: string;
}

/** Lightweight 404 Page Not Found view using AX framework components. */
export const AXPageNotFound = () => {
  const navigate = useNavigate();

  return (
      <>
        <div className="ax-h-full ax-gap-2 ax-flex ax-flex-col ax-items-center ax-justify-center ax-rounded-full ax-bg-primary-light ax-text-primary">
            <h2 className="ax-text-xl ax-font-semibold ax-text-gray-900 ax-m-0">
                404 Page Not Found
            </h2>
            <p className="ax-text-sm ax-text-gray-600 ax-m-0">
                The page you are looking for doesn't exist or has been moved.
            </p>
            <AXButton
                propsLabel="Go Back"
                propsSize="sm"
                propsStartIcon={<Icon className='ax-me-1' name="arrow-left" size={16} />}
                propsClassName="ax-bg-primary ax-text-white ax-rounded-md"
                onClick={() => navigate(-1)}
            />
        </div>
    </>
  );
};

export default AXPageNotFound;
