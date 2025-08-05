import { Link } from 'react-router-dom'; 
import SvgIcon from '@mui/material/SvgIcon';

export default function SitemarkIcon() {
  return (
    <Link to="/">
      <SvgIcon sx={{ height: 21, width: 100, mr: 2 }}>
        <svg
          width={86}
          height={19}
          viewBox="0 0 86 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <text
            fill="#4876EE"
            fontFamily="Arial, sans-serif"
            fontSize="13"
            fontWeight="bold"
            x="8"
            y="15"
          >
            eco-support
          </text>
        </svg>
      </SvgIcon>
    </Link>
  );
}
