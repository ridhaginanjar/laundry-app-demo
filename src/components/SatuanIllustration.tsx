interface SatuanIllustrationProps {
  itemId: string;
}

/**
 * Ilustrasi vektor khusus untuk masing-masing dari 28 item laundry satuan
 * dengan gaya garis bersih putih-biru langit yang serasi dengan RAPIIN MATE.
 */
export function SatuanIllustration({ itemId }: SatuanIllustrationProps) {
  return (
    <div
      aria-hidden="true"
      className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-sky-50/80 border border-sky-100 flex items-center justify-center shrink-0 text-sky-700"
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8 sm:w-9 sm:h-9"
      >
        {renderItemGraphic(itemId)}
      </svg>
    </div>
  );
}

function renderItemGraphic(id: string) {
  switch (id) {
    // sat-01: Bedcover (selimut tebal berjahit pola kotak)
    case 'sat-01':
      return (
        <>
          <rect x="8" y="12" width="32" height="24" rx="4" fill="#E0F2FE" stroke="currentColor" strokeWidth="2" />
          <path d="M8 20H40M8 28H40M19 12V36M29 12V36" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.65" />
          <path d="M12 10H36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    // sat-02: Seprai (kain kasur rapi dengan lipatan sudut)
    case 'sat-02':
      return (
        <>
          <rect x="7" y="15" width="34" height="20" rx="3" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
          <path d="M7 22H41" stroke="currentColor" strokeWidth="2" />
          <path d="M10 15L14 22M38 15L34 22" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11" y="25" width="26" height="6" rx="1.5" fill="#BAE6FD" />
        </>
      );

    // sat-03: Selimut Tebal / Blanket (gulungan selimut berlapis)
    case 'sat-03':
      return (
        <>
          <rect x="9" y="16" width="30" height="18" rx="6" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="14" cy="25" rx="5" ry="9" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
          <path d="M14 22C15.5 22 16.5 23.5 16.5 25C16.5 26.5 15.5 28 14 28" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M22 21H34M22 28H34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
        </>
      );

    // sat-04: Bantal / Guling
    case 'sat-04':
      return (
        <>
          <rect x="7" y="13" width="22" height="16" rx="4" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
          <rect x="11" y="17" width="14" height="8" rx="2" fill="#E0F2FE" />
          <rect x="20" y="25" width="21" height="10" rx="5" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" />
          <path d="M24 25V35M37 25V35" stroke="currentColor" strokeWidth="1.5" />
        </>
      );

    // sat-05: Matras Protector
    case 'sat-05':
      return (
        <>
          <path d="M9 17L24 11L39 17V31L24 37L9 31V17Z" fill="#E0F2FE" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M9 17L24 23L39 17" stroke="currentColor" strokeWidth="1.75" />
          <path d="M24 23V37" stroke="currentColor" strokeWidth="1.75" />
          <path d="M14 29L11 33M34 29L37 33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    // sat-06: Gorden (per lembar)
    case 'sat-06':
      return (
        <>
          <path d="M8 10H40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 10H36L34 38H14L12 10Z" fill="#E0F2FE" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 10V38M24 10V38M30 10V38" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7" />
          <path d="M13 25H35" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </>
      );

    // sat-07: Karpet Standar / Sajadah Tebal
    case 'sat-07':
      return (
        <>
          <rect x="12" y="10" width="24" height="28" rx="2" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" />
          <rect x="16" y="14" width="16" height="20" rx="1" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.5" />
          <path d="M18 22L24 17L30 22V31H18V22Z" fill="#E0F2FE" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 7V10M20 7V10M28 7V10M34 7V10M14 38V41M20 38V41M28 38V41M34 38V41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      );

    // sat-08: Handuk Besar
    case 'sat-08':
      return (
        <>
          <rect x="10" y="14" width="28" height="10" rx="4" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
          <rect x="10" y="25" width="28" height="10" rx="4" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" />
          <path d="M14 19H34M14 30H34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      );

    // sat-09: Jas
    case 'sat-09':
      return (
        <>
          <path d="M16 10L10 15L12 37H36L38 15L32 10L24 16L16 10Z" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M19 12L24 24L29 12" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M24 24V37" stroke="currentColor" strokeWidth="1.75" />
          <path d="M28 23H33" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </>
      );

    // sat-10: Blazer / Rompi (Vest)
    case 'sat-10':
      return (
        <>
          <path d="M17 10L13 18V37H35V18L31 10L24 21L17 10Z" fill="#E0F2FE" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 21V37" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="21" cy="26" r="1.2" fill="currentColor" />
          <circle cx="21" cy="31" r="1.2" fill="currentColor" />
        </>
      );

    // sat-11: Celana Bahan
    case 'sat-11':
      return (
        <>
          <path d="M14 10H34L36 38H27L24 22L21 38H12L14 10Z" fill="#E0F2FE" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M14 14H34" stroke="currentColor" strokeWidth="1.75" />
          <path d="M18 19L17 34M30 19L31 34" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </>
      );

    // sat-12: Rok Bahan / Rok Plisket
    case 'sat-12':
      return (
        <>
          <path d="M16 11H32L37 37H11L16 11Z" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M16 15H32" stroke="currentColor" strokeWidth="1.75" />
          <path d="M20 15L18 37M24 15V37M28 15L30 37" stroke="currentColor" strokeWidth="1.5" />
        </>
      );

    // sat-13: Batik / Kemeja
    case 'sat-13':
      return (
        <>
          <path d="M17 10L9 16L13 23L16 21V38H32V21L35 23L39 16L31 10L24 14L17 10Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M19 11L24 17L29 11" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M24 17V38" stroke="currentColor" strokeWidth="1.5" />
          <rect x="26" y="21" width="4" height="4" rx="0.5" fill="#BAE6FD" stroke="currentColor" strokeWidth="1.2" />
        </>
      );

    // sat-14: Kebaya / Gaun Pesta
    case 'sat-14':
      return (
        <>
          <path d="M18 10L15 17L19 22L12 38H36L29 22L33 17L30 10L24 14L18 10Z" fill="#E0F2FE" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M19 22H29" stroke="currentColor" strokeWidth="1.75" />
          <path d="M24 22V38" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
        </>
      );

    // sat-15: Gamis / Abaya / Kaftan
    case 'sat-15':
      return (
        <>
          <path d="M18 9L10 17L13 24L16 22L14 39H34L32 22L35 24L38 17L30 9L24 13L18 9Z" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 13V23" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M16 25H32" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7" />
        </>
      );

    // sat-16: Mukena Set
    case 'sat-16':
      return (
        <>
          <path d="M24 9C17 9 12 16 11 28H37C36 16 31 9 24 9Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="24" cy="17" rx="4" ry="5" fill="#E0F2FE" stroke="currentColor" strokeWidth="1.75" />
          <path d="M14 28L13 38H35L34 28" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </>
      );

    // sat-17: Jaket Kulit / Jaket Tebal
    case 'sat-17':
      return (
        <>
          <path d="M16 10L9 16L11 32H15V37H33V32H37L39 16L32 10L24 15L16 10Z" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 15V37" stroke="currentColor" strokeWidth="2" />
          <path d="M17 13L21 18M31 13L27 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M15 34H33" stroke="currentColor" strokeWidth="1.75" />
        </>
      );

    // sat-18: Jaket Denim / Hoodie / Sweater
    case 'sat-18':
      return (
        <>
          <path d="M18 11C18 8.5 20.5 7 24 7C27.5 7 30 8.5 30 11L38 17L35 28H32V38H16V28H13L10 17L18 11Z" fill="#E0F2FE" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M21 14V20M27 14V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="19" y="27" width="10" height="6" rx="2" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.5" />
        </>
      );

    // sat-19: Celana Jeans / Chino
    case 'sat-19':
      return (
        <>
          <path d="M14 10H34L36 38H27L24 21L21 38H12L14 10Z" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M14 14H34" stroke="currentColor" strokeWidth="1.75" />
          <path d="M14 18C17 18 19 16 19 14M34 18C31 18 29 16 29 14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M24 14V20" stroke="currentColor" strokeWidth="1.5" />
        </>
      );

    // sat-20: Dasi / Syal / Pashmina
    case 'sat-20':
      return (
        <>
          <path d="M14 15C14 11 19 9 24 9C29 9 34 11 34 15C34 19 29 21 24 21C19 21 14 19 14 15Z" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" />
          <path d="M17 20L14 37L20 35L23 21" fill="#E0F2FE" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M27 21L30 38L35 36L31 20" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </>
      );

    // sat-21: Sepatu
    case 'sat-21':
      return (
        <>
          <path d="M9 28L13 16L21 21C25 23 31 23 36 25C39 26 40 29 39 32H9V28Z" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <rect x="8" y="32" width="32" height="5" rx="2" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
          <path d="M21 21L24 18M25 23L27 20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </>
      );

    // sat-22: Tas Ransel / Tas Kerja
    case 'sat-22':
      return (
        <>
          <path d="M19 12V9C19 8 20 7 21 7H27C28 7 29 8 29 9V12" stroke="currentColor" strokeWidth="2" />
          <rect x="12" y="12" width="24" height="27" rx="5" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" />
          <rect x="16" y="24" width="16" height="11" rx="2" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.75" />
          <path d="M16 19H32" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </>
      );

    // sat-23: Tas Selempang / Clutch
    case 'sat-23':
      return (
        <>
          <path d="M14 20C14 12 18 8 24 8C30 8 34 12 34 20" stroke="currentColor" strokeWidth="2" />
          <rect x="10" y="20" width="28" height="17" rx="4" fill="#E0F2FE" stroke="currentColor" strokeWidth="2" />
          <path d="M10 25L24 29L38 25" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="24" cy="29" r="2" fill="currentColor" />
        </>
      );

    // sat-24: Topi
    case 'sat-24':
      return (
        <>
          <path d="M11 27C11 18 16 13 23 13C30 13 34 18 34 27H11Z" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" />
          <path d="M11 27H40C40 30 37 32 33 32H13C11.5 32 11 30 11 27Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="23" cy="12" r="1.5" fill="currentColor" />
        </>
      );

    // sat-25: Helm
    case 'sat-25':
      return (
        <>
          <path d="M10 26C10 16 16 10 25 10C33 10 38 15 38 23V30C38 33 35 35 31 35H16C12 35 10 31 10 26Z" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" />
          <path d="M23 18H37V27H25C22.5 27 21 25 21 22.5C21 20 21.8 18 23 18Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
          <circle cx="15" cy="27" r="2" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.5" />
        </>
      );

    // sat-26: Boneka Sedang
    case 'sat-26':
      return (
        <>
          <circle cx="16" cy="14" r="3.5" fill="#BAE6FD" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="32" cy="14" r="3.5" fill="#BAE6FD" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="24" cy="20" r="8" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
          <path d="M17 27C15 29 14 33 16 36H32C34 33 33 29 31 27" fill="#E0F2FE" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="21" cy="19" r="1.2" fill="currentColor" />
          <circle cx="27" cy="19" r="1.2" fill="currentColor" />
          <ellipse cx="24" cy="22.5" rx="2.5" ry="1.8" fill="#BAE6FD" stroke="currentColor" strokeWidth="1.2" />
        </>
      );

    // sat-27: Boneka Besar
    case 'sat-27':
      return (
        <>
          <circle cx="14" cy="12" r="4" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" />
          <circle cx="34" cy="12" r="4" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="18" r="9" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
          <rect x="13" y="26" width="22" height="14" rx="7" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" />
          <circle cx="21" cy="17" r="1.2" fill="currentColor" />
          <circle cx="27" cy="17" r="1.2" fill="currentColor" />
          <path d="M21 31L24 34L27 31" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // sat-28: Stroller Bayi
    case 'sat-28':
    default:
      return (
        <>
          <path d="M13 13H17L20 26H35L38 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 18C21 12 26 9 32 9C35 9 38 12 38 18H21Z" fill="#BAE6FD" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 26H35L33 31H21L20 26Z" fill="#E0F2FE" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="20" cy="36" r="3.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
          <circle cx="34" cy="36" r="3.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
        </>
      );
  }
}
