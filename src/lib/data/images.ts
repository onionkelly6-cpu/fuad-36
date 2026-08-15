// Central photo bank. Images are self-hosted in public/images (downloaded
// from Unsplash) so the site doesn't depend on a third party's live CDN.
// Kept in one place so swapping to CMS-managed media later only touches
// this file.

const local = (id: string) => `/images/${id}.jpg`;

export const houseExteriors = [
  local("1568605114967-8130f3a36994"),
  local("1600585154340-be6161a56a0c"),
  local("1600596542815-ffad4c1539a9"),
  local("1600607687939-ce8a6c25118c"),
  local("1600585154526-990dced4db0d"),
  local("1512917774080-9991f1c4c750"),
  local("1564013799919-ab600027ffc6"),
  local("1523217582562-09d0def993a6"),
  local("1613977257363-707ba9348227"),
  local("1580587771525-78b9dba3b914"),
  local("1600047509807-ba8f99d2cdde"),
  local("1560518883-ce09059eeffa"),
];

export const interiors = [
  local("1600210492486-724fe5c67fb0"),
  local("1600585154363-67eb9e2e2099"),
  local("1616486338812-3dadae4b4ace"),
  local("1600607687920-4e2a09cf159d"),
  local("1556911220-e15b29be8c8f"),
  local("1556909212-d5b604d0c90d"),
  local("1522708323590-d24dbb6b0267"),
  local("1615873968403-89e068629265"),
  local("1584622650111-993a426fbf0a"),
  local("1584622781564-1d987f7333c1"),
  local("1552321554-5fefe8c9ef14"),
  local("1600566753086-00f18fb6b3ea"),
];

export const apartmentCondoExteriors = [
  local("1502672260266-1c1ef2d93688"),
  local("1493809842364-78817add7ffb"),
  local("1571939228382-b2f2b585ce15"),
  local("1521791136064-7986c2920216"),
];

export const land = [
  local("1580216643062-cf460548a66a"),
  local("1500382017468-9049fed747ef"),
  local("1444858291040-58f756a3bdd6"),
  local("1554995207-c18c203602cb"),
  local("1524758631624-e2822e304c36"),
];

export const commercial = [
  local("1497366216548-37526070297c"),
  local("1497366811353-6870744d04b2"),
  local("1497366754035-f200968a6e72"),
  local("1568992687947-868a62a9f521"),
  local("1600880292203-757bb62b4baf"),
];

export const agentHeadshots = [
  local("1573496359142-b8d87734a5a2"),
  local("1560250097-0b93528c311a"),
  local("1580489944761-15a19d654956"),
  local("1519345182560-3f2917c472ef"),
  local("1500648767791-00dcc994a43e"),
];

export const testimonialAvatars = [
  local("1544005313-94ddf0286df2"),
  local("1507003211169-0a1dd7228f2d"),
  local("1531123897727-8f129e1688ce"),
  local("1544725176-7c40e5a71c5e"),
  local("1607746882042-944635dfe10e"),
];

export const heroImage = local("1600047509807-ba8f99d2cdde");
export const aboutOfficeImage = local("1497366811353-6870744d04b2");
export const contactHeroImage = local("1600607687939-ce8a6c25118c");

export const heroSlides = [
  local("1600047509807-ba8f99d2cdde"),
  local("1600585154340-be6161a56a0c"),
  local("1613977257363-707ba9348227"),
  local("1560518883-ce09059eeffa"),
  local("1512917774080-9991f1c4c750"),
];
