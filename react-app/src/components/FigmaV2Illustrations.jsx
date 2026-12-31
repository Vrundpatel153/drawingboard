import React from 'react';

function figmaPngIcon(file, defaultAlt = '') {
  return function FigmaExtractedIcon({ className = '', alt = defaultAlt, style }) {
    return (
      <img
        src={`/figma-v2/icons/${file}`}
        alt={alt}
        aria-hidden={alt ? undefined : 'true'}
        className={className}
        style={{ display: 'block', height: 'auto', objectFit: 'contain', ...style }}
      />
    );
  };
}

export const BinocularsIcon = figmaPngIcon('binoculars.png');
export const LayersStackIcon = figmaPngIcon('layers.png');
export const LaptopBoxIcon = figmaPngIcon('laptop_box.png');
export const RocketIcon = figmaPngIcon('rocket.png');
export const StudioRocketIcon = figmaPngIcon('rocket_studio.png');
export const PromiseBadgeIcon = figmaPngIcon('promise_100.png');
export const HandshakeIcon = figmaPngIcon('handshake.png');
export const SwatchesIcon = figmaPngIcon('swatches.png');
export const ShippingBoxIcon = figmaPngIcon('shipping_box.png');
export const LaptopCursorIcon = figmaPngIcon('laptop_cursor.png');
export const MagnifyingGlassIcon = figmaPngIcon('magnifier.png');
export const ChessKnightIcon = figmaPngIcon('chess_knight.png');
export const PackagingTabletIcon = figmaPngIcon('pkg_tablet.png');
export const StructureOpenBoxIcon = figmaPngIcon('pkg_open_box.png');
export const ProdHandoffDocIcon = figmaPngIcon('pkg_doc.png');
export const DielineBuildIcon = figmaPngIcon('die_build.png');
export const DielinePlaceIcon = figmaPngIcon('die_place.png');
export const DielinePrintIcon = figmaPngIcon('die_print.png');
export const DielineFoldIcon = figmaPngIcon('die_fold.png');
export const PkgDiscoverChartIcon = figmaPngIcon('pkg_discover_chart.png');
export const PkgLaptopDesignIcon = figmaPngIcon('pkg_laptop_design.png');
export const PkgAdaptBoxesIcon = figmaPngIcon('pkg_adapt_boxes.png');
export const PkgChecklistIcon = figmaPngIcon('pkg_checklist.png');
export const CoreEngagementBoxIcon = figmaPngIcon('pkg_scope_core.png');
export const AdditionalServicesBoxesIcon = figmaPngIcon('pkg_scope_add.png');
export const CoreIdentityIcon = figmaPngIcon('brand_core.png');
export const AdditionalAppsIcon = figmaPngIcon('brand_add.png');
export const PricingScopeIcon = figmaPngIcon('pricing_hero_scope.png');
export const ContactUploadIcon = figmaPngIcon('contact_upload.png');
export const ContactEmailIcon = figmaPngIcon('contact_email.png');
export const ContactPhoneIcon = figmaPngIcon('contact_phone.png');
export const HospDiscoverIcon = figmaPngIcon('hosp_discover.png');
export const HospBookIcon = figmaPngIcon('hosp_book.png');
export const HospArriveIcon = figmaPngIcon('hosp_arrive.png');
export const HospExperienceIcon = figmaPngIcon('hosp_experience.png');
export const HospRememberIcon = figmaPngIcon('hosp_remember.png');
export const VpSignalIcon = figmaPngIcon('vp_signal.png');
export const VpSystemIcon = figmaPngIcon('vp_system.png');
export const VpScaleIcon = figmaPngIcon('vp_scale.png');
export const ThankYouMailIcon = figmaPngIcon('thank_you_mail.png');
export const ErrorWindowIcon = figmaPngIcon('error_404_window.png');
