import * as React from 'react';
import theme from './onepirate/modules/theme';
import Home from './onepirate/Home';

import PropTypes from 'prop-types';
// import Head from 'docs/src/modules/components/Head';

const AppTheme = (props)=>{
  const { children } = props;
  return (
    <React.Fragment>
      {children}
    </React.Fragment>
  );
}

AppTheme.propTypes = {
  children: PropTypes.node.isRequired,
};

export default function Page() {
  return (
    <AppTheme title="Onepirate theme - MUI" description="A onepirate theme">
      <Home />
    </AppTheme>
  );
}