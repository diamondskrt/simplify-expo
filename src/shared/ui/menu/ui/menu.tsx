import React from 'react';
import type { GestureResponderEvent } from 'react-native';

import { Icon } from '../../icon';
import type { IMenuItem, IMenuProps } from '../model';

import { MenuComp, MenuItem, MenuItemLabel } from './menu-items';

const Menu = React.forwardRef<React.ComponentRef<typeof MenuComp>, IMenuProps>(
  function Menu(
    { items, onSelect, menuItemProps, menuItemLabelProps, ...props },
    ref
  ) {
    return (
      <MenuComp {...props} ref={ref}>
        {items.map((item: IMenuItem) => (
          <MenuItem
            key={item.value}
            onPress={(event: GestureResponderEvent) =>
              onSelect?.(item.value, event)
            }
            {...menuItemProps}
          >
            {item.prependIcon && (
              <Icon as={item.prependIcon.as} size="sm" className="mr-2" />
            )}
            <MenuItemLabel {...menuItemLabelProps} size="sm">
              {item.label}
            </MenuItemLabel>
            {item.appendIcon && (
              <Icon as={item.appendIcon.as} size="sm" className="ml-2" />
            )}
          </MenuItem>
        ))}
      </MenuComp>
    );
  }
);

Menu.displayName = 'Menu';

export { Menu };
