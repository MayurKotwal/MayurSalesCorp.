const styles = {
  boxWidth: "w-full",

  heading2: "font-poppins font-semibold xs:text-[48px] text-[40px] text-textPrimary xs:leading-[76.8px] leading-[66.8px] w-full",
  paragraph: "font-poppins font-normal text-textSecondary text-[18px] leading-[30.8px]",

  flexCenter: "flex justify-center items-center",
  flexStart: "flex justify-center items-start",

  paddingX: "px-4 sm:px-6 lg:px-8",
  paddingY: "py-8 sm:py-12 lg:py-16",
  padding: "px-4 sm:px-6 lg:px-8 py-8 sm:py-12",

  marginX: "mx-4 sm:mx-6 lg:mx-8",
  marginY: "my-8 sm:my-12 lg:my-16",
}

export const layout = {
  section: `flex md:flex-row flex-col ${styles.paddingY}`,
  sectionReverse: `flex md:flex-row flex-col-reverse ${styles.paddingY}`,

  sectionImgReverse: `flex-1 flex ${styles.flexCenter} md:mr-10 mr-0 md:mt-0 mt-10 relative`,
  sectionImg: `flex-1 flex ${styles.flexCenter} md:ml-10 ml-0 md:mt-0 mt-10 relative`,

  sectionInfo: `flex-1 ${styles.flexStart} flex-col`,
}

export default styles;