import React from 'react';

function figmaPngIcon(file, w, h, defaultAlt = '') {
  return function FigmaExtractedIcon({ className = '', alt = defaultAlt, style, loading = 'lazy' }) {
    return (
      <img
        src={`/figma-v2/icons/${file}`}
        alt={alt}
        width={w}
        height={h}
        aria-hidden={alt ? undefined : 'true'}
        loading={loading}
        decoding="async"
        className={className}
        style={{ display: 'block', height: 'auto', objectFit: 'contain', ...style }}
      />
    );
  };
}

export const BinocularsIcon = figmaPngIcon('binoculars.png', 95, 93);
export const LayersStackIcon = figmaPngIcon('layers.png', 111, 125);
export const LaptopBoxIcon = figmaPngIcon('laptop_box.png', 150, 127);
export const RocketIcon = figmaPngIcon('rocket.png', 116, 130);
export const StudioRocketIcon = figmaPngIcon('rocket_studio.png', 179, 174);
export const PromiseBadgeIcon = figmaPngIcon('promise_100.png', 161, 162);
export const HandshakeIcon = figmaPngIcon('handshake.png', 268, 211);
export const SwatchesIcon = figmaPngIcon('swatches.png', 200, 196);
export const ShippingBoxIcon = figmaPngIcon('shipping_box.png', 180, 225);
export const LaptopCursorIcon = figmaPngIcon('laptop_cursor.png', 200, 168);
export const MagnifyingGlassIcon = figmaPngIcon('magnifier.png', 162, 185);
export const ChessKnightIcon = figmaPngIcon('chess_knight.png', 135, 175);
export const PackagingTabletIcon = figmaPngIcon('pkg_tablet.png', 99, 94);
export const StructureOpenBoxIcon = figmaPngIcon('pkg_open_box.png', 111, 116);
export const ProdHandoffDocIcon = figmaPngIcon('pkg_doc.png', 95, 99);
export const DielineBuildIcon = figmaPngIcon('die_build.png', 196, 127);
export const DielinePlaceIcon = figmaPngIcon('die_place.png', 214, 127);
export const DielinePrintIcon = figmaPngIcon('die_print.png', 205, 130);
export const DielineFoldIcon = figmaPngIcon('die_fold.png', 230, 145);
export const PkgDiscoverChartIcon = figmaPngIcon('pkg_discover_chart.png', 181, 214);
export const PkgLaptopDesignIcon = figmaPngIcon('pkg_laptop_design.png', 183, 165);
export const PkgAdaptBoxesIcon = figmaPngIcon('pkg_adapt_boxes.png', 213, 178);
export const PkgChecklistIcon = figmaPngIcon('pkg_checklist.png', 172, 207);
export const CoreEngagementBoxIcon = figmaPngIcon('pkg_scope_core.png', 184, 221);
export const AdditionalServicesBoxesIcon = figmaPngIcon('pkg_scope_add.png', 190, 160);
export const CoreIdentityIcon = figmaPngIcon('brand_core.png', 166, 137);
export const AdditionalAppsIcon = figmaPngIcon('brand_add.png', 179, 132);
export const PricingScopeIcon = figmaPngIcon('pricing_hero_scope.png', 254, 168);
export const ContactUploadIcon = figmaPngIcon('contact_upload.png', 108, 90);
export const ContactEmailIcon = figmaPngIcon('contact_email.png', 137, 140);
export const ContactPhoneIcon = figmaPngIcon('contact_phone.png', 132, 140);
export const HospDiscoverIcon = figmaPngIcon('hosp_discover.png', 96, 92);
export const HospBookIcon = figmaPngIcon('hosp_book.png', 88, 80);
export const HospArriveIcon = figmaPngIcon('hosp_arrive.png', 79, 103);
export const HospExperienceIcon = figmaPngIcon('hosp_experience.png', 100, 94);
export const HospRememberIcon = figmaPngIcon('hosp_remember.png', 99, 92);
export const VpSignalIcon = figmaPngIcon('vp_signal.png', 174, 186);
export const VpSystemIcon = figmaPngIcon('vp_system.png', 165, 191);
export const VpScaleIcon = figmaPngIcon('vp_scale.png', 177, 189);
export const ThankYouMailIcon = figmaPngIcon('thank_you_mail.png', 320, 340);
export const ErrorWindowIcon = figmaPngIcon('error_404_window.png', 354, 355);
