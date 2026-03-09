import React from 'react';

// components
import SingleSlideCarousel from 'src/components/carousels/singleSlide';
// slides data
import { data } from './data';
// mui
import { Stack } from '@mui/material';

export default function Hero({}) {
  return (
    <Stack direction="row" gap={2} mt={2}>
      <SingleSlideCarousel data={data} />
    </Stack>
  );
}
