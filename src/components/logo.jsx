import PropTypes from 'prop-types';
import { useRouter } from 'next-nprogress-bar';

// mui
import { Box } from '@mui/material';

export const Logo = () => {
  const { push } = useRouter();

  return (
    <Box
      sx={{
        cursor: 'pointer',

        img: {
          width: 150,
          height: 'auto'
        }
      }}
      onClick={() => push('/')}
    >
      <Box component="img" src="/FARMCART-LOGO.png" alt="Farmcart logo" />
    </Box>
  );
};

Logo.propTypes = {
  sx: PropTypes.object,
  isMobile: PropTypes.bool
};
export default Logo;
