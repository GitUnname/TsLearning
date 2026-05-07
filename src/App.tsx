import { Typography } from '@nlmk/ds-2.0';
import React from 'react';
import s from './styles/blocks.module.scss';

export const App = () => {
  const appTitle = 'TestApp';

  return (
    <div className={s?.appLayout}>
      <Typography>{appTitle}</Typography>
    </div>
  );
};
