import React from 'react';
import renderer from 'react-test-renderer';
import { ShareMenuReactView } from 'react-native-share-menu';
import Share from '../Share';

jest.mock('react-native-share-menu', () => ({
  ShareMenuReactView: {
    data: jest.fn(),
    dismissExtension: jest.fn(),
    continueInApp: jest.fn(),
  },
}));

const renderShare = async () => {
  let tree;
  await renderer.act(async () => {
    tree = renderer.create(<Share />);
  });
  return tree;
};

it('displays the first item of the share payload', async () => {
  ShareMenuReactView.data.mockResolvedValue({
    data: [{ mimeType: 'text/plain', data: 'Shared text' }],
  });

  const tree = await renderShare();

  expect(JSON.stringify(tree.toJSON())).toContain('Shared text');
});

it('renders without shared content when the share payload is empty', async () => {
  ShareMenuReactView.data.mockResolvedValue({ data: [] });

  const tree = await renderShare();

  expect(tree.root.findByProps({ title: 'Dismiss' })).toBeTruthy();
  expect(JSON.stringify(tree.toJSON())).not.toContain('Shared text');
});
