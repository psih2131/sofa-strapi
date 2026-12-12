import type { Schema, Struct } from '@strapi/strapi';

export interface SharedCharacteristicItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_characteristic_items';
  info: {
    displayName: 'characteristic_item';
  };
  attributes: {
    name: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedColors extends Struct.ComponentSchema {
  collectionName: 'components_shared_colors';
  info: {
    displayName: 'colors';
  };
  attributes: {
    color_code: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#000000'>;
  };
}

export interface SharedContactItme extends Struct.ComponentSchema {
  collectionName: 'components_shared_contact_itmes';
  info: {
    displayName: 'contact_itme';
  };
  attributes: {
    link: Schema.Attribute.String;
    svg_code_icon: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedOfficesList extends Struct.ComponentSchema {
  collectionName: 'components_shared_offices_lists';
  info: {
    displayName: 'offices_list';
  };
  attributes: {
    text: Schema.Attribute.RichText;
    title: Schema.Attribute.String;
  };
}

export interface SharedPhoneItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_phone_items';
  info: {
    displayName: 'phone_item';
  };
  attributes: {
    phone_link: Schema.Attribute.String;
    phone_value: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'shared.characteristic-item': SharedCharacteristicItem;
      'shared.colors': SharedColors;
      'shared.contact-itme': SharedContactItme;
      'shared.offices-list': SharedOfficesList;
      'shared.phone-item': SharedPhoneItem;
    }
  }
}
