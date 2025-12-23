import { InspectorControls } from '@wordpress/block-editor';
import { ColorPicker } from '@wordpress/components';
import React from 'react';

const Settings = ({ attributes, setAttributes }) => {
  const { background } = attributes;
  return <InspectorControls>
    <ColorPicker color={background} onChange={val => setAttributes({ background: val })} />
  </InspectorControls>
};

export default Settings;