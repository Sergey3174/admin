import { H5 } from '../../../AbstractElements';
import React, { Fragment } from 'react';
import { CardHeader } from 'reactstrap';

const HeaderCard = ({ title, span1, span2, mainClasses, actions, titleAddon }) => {
  return (
    <Fragment>
      <CardHeader
        className={`${
          mainClasses ? mainClasses : ''
        } d-flex flex-wrap align-items-start align-items-md-center gap-3`}
      >
        <div style={{ flex: '0 1 auto', minWidth: 0, maxWidth: '100%' }}>
          <div className='d-flex flex-wrap align-items-center gap-2'>
            <H5 className='mb-0'>{title}</H5>
            {titleAddon ? titleAddon : ''}
          </div>
          {span1 ? <span>{span1}</span> : ''}
          {span2 ? <span>{span2}</span> : ''}
        </div>
        {actions ? (
          <div
            className='d-flex flex-wrap align-items-center justify-content-end gap-2 ms-auto'
            style={{ flex: '1 1 760px', minWidth: 0, maxWidth: '100%' }}
          >
            {actions}
          </div>
        ) : (
          ''
        )}
      </CardHeader>
    </Fragment>
  );
};

export default HeaderCard;
