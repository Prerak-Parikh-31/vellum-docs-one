'use client';

import { ButtonDemo, InputDemo, CardDemo, BadgeDemo } from './CoreDemos';
import { ModalDemo, DropdownDemo, AlertDemo, TooltipDemo, ToastDemo } from './OverlayDemos';
import { TabsDemo, AccordionDemo, NavigationDemo, TableDemo } from './DataDemos';

export const DEMO_REGISTRY = {
  buttons: ButtonDemo,
  inputs: InputDemo,
  cards: CardDemo,
  badges: BadgeDemo,
  modal: ModalDemo,
  dropdown: DropdownDemo,
  tabs: TabsDemo,
  accordion: AccordionDemo,
  navigation: NavigationDemo,
  tables: TableDemo,
  alerts: AlertDemo,
  tooltips: TooltipDemo,
  'toast-notifications': ToastDemo,
};
