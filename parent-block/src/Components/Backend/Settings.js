import { InspectorControls } from '@wordpress/block-editor';
import { ColorPicker } from '@wordpress/components';
import React from 'react';

const Settings = ({attributes,setAttributes}) => {
  return <InspectorControls>
        <ColorPicker onChange={val=>console.log(val)} />
    </InspectorControls>
};

export default Settings;