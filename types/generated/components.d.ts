import type { Schema, Struct } from '@strapi/strapi';

export interface SharedAboutSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_secs';
  info: {
    displayName: 'about_sec';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.RichText;
    title: Schema.Attribute.String;
  };
}

export interface SharedCategorySec extends Struct.ComponentSchema {
  collectionName: 'components_shared_category_secs';
  info: {
    displayName: 'category_sec';
  };
  attributes: {
    products_categories: Schema.Attribute.Relation<
      'oneToMany',
      'api::products-category.products-category'
    >;
  };
}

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

export interface SharedChoiceSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_choice_secs';
  info: {
    displayName: 'choice_sec';
  };
  attributes: {
    img_1: Schema.Attribute.Media<'images'>;
    img_2: Schema.Attribute.Media<'images'>;
    img_3: Schema.Attribute.Media<'images'>;
    text_1: Schema.Attribute.Text;
    text_2: Schema.Attribute.Text;
    text_3: Schema.Attribute.String;
    text_4: Schema.Attribute.String;
    titile_3: Schema.Attribute.String;
    title_1: Schema.Attribute.String;
    title_2: Schema.Attribute.String;
    title_4: Schema.Attribute.String;
  };
}

export interface SharedColabIconItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_colab_icon_items';
  info: {
    displayName: 'colab_icon_item';
  };
  attributes: {
    img: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.String;
  };
}

export interface SharedColabSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_colab_secs';
  info: {
    displayName: 'colab_sec';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    colab_icon_item: Schema.Attribute.Component<'shared.colab-icon-item', true>;
    product_colabs: Schema.Attribute.Relation<
      'oneToMany',
      'api::product.product'
    >;
    section_link: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.RichText;
    title_sec: Schema.Attribute.String;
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

export interface SharedFormSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_form_secs';
  info: {
    displayName: 'form_sec';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedHeroInfoNumber extends Struct.ComponentSchema {
  collectionName: 'components_shared_hero_info_numbers';
  info: {
    displayName: 'hero_info_number';
  };
  attributes: {
    text: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedHeroSlide extends Struct.ComponentSchema {
  collectionName: 'components_shared_hero_slides';
  info: {
    displayName: 'hero_slide';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    product_item: Schema.Attribute.Relation<'oneToOne', 'api::product.product'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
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

export interface SharedOzonSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_ozon_secs';
  info: {
    displayName: 'ozon_sec';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    img_1: Schema.Attribute.Media<'images'>;
    img_2: Schema.Attribute.Media<'images'>;
    img_3: Schema.Attribute.Media<'images'>;
    link_1: Schema.Attribute.String;
    link_2: Schema.Attribute.String;
    link_3: Schema.Attribute.String;
    text_for_img_2: Schema.Attribute.String;
    text_for_img_3: Schema.Attribute.String;
    title_sec: Schema.Attribute.String;
  };
}

export interface SharedPartnersItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_partners_items';
  info: {
    displayName: 'partners_item';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images'>;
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

export interface SharedProductionSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_production_secs';
  info: {
    displayName: 'production_sec';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedSaleSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_sale_secs';
  info: {
    displayName: 'sale_sec';
  };
  attributes: {
    products_sale: Schema.Attribute.Relation<
      'oneToMany',
      'api::product.product'
    >;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'Seo';
  };
  attributes: {
    canonical_url: Schema.Attribute.String;
    og_description: Schema.Attribute.Text;
    og_image: Schema.Attribute.Media<'images'>;
    og_image_alt: Schema.Attribute.String;
    og_title: Schema.Attribute.String;
    og_type: Schema.Attribute.Enumeration<['website', 'article', 'product']> &
      Schema.Attribute.DefaultTo<'website'>;
    og_url: Schema.Attribute.String;
    robots: Schema.Attribute.Enumeration<
      [
        'index, follow',
        'noindex, follow',
        'index, nofollow',
        'noindex, nofollow',
      ]
    > &
      Schema.Attribute.DefaultTo<'index, follow'>;
    seo_description: Schema.Attribute.Text;
    seo_keywords: Schema.Attribute.String;
    seo_title: Schema.Attribute.String;
    structured_data: Schema.Attribute.JSON;
    twitter_card: Schema.Attribute.Enumeration<
      ['summary', 'summary_large_image']
    > &
      Schema.Attribute.DefaultTo<'summary_large_image'>;
    twitter_description: Schema.Attribute.Text;
    twitter_image: Schema.Attribute.Media<'images'>;
    twitter_title: Schema.Attribute.String;
  };
}

export interface SharedWhereSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_where_secs';
  info: {
    displayName: 'where_sec';
  };
  attributes: {
    instagram_img: Schema.Attribute.Media<'images'>;
    Instagram_link: Schema.Attribute.String;
    VK_img: Schema.Attribute.Media<'images'>;
    VK_link: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'shared.about-sec': SharedAboutSec;
      'shared.category-sec': SharedCategorySec;
      'shared.characteristic-item': SharedCharacteristicItem;
      'shared.choice-sec': SharedChoiceSec;
      'shared.colab-icon-item': SharedColabIconItem;
      'shared.colab-sec': SharedColabSec;
      'shared.colors': SharedColors;
      'shared.contact-itme': SharedContactItme;
      'shared.form-sec': SharedFormSec;
      'shared.hero-info-number': SharedHeroInfoNumber;
      'shared.hero-slide': SharedHeroSlide;
      'shared.offices-list': SharedOfficesList;
      'shared.ozon-sec': SharedOzonSec;
      'shared.partners-item': SharedPartnersItem;
      'shared.phone-item': SharedPhoneItem;
      'shared.production-sec': SharedProductionSec;
      'shared.sale-sec': SharedSaleSec;
      'shared.seo': SharedSeo;
      'shared.where-sec': SharedWhereSec;
    }
  }
}
