import logo from "../../assets/images/Logo.svg";
import linkedin from "../../assets/images/link.svg";
import instagram from "../../assets/images/insta.svg";
import facebook from "../../assets/images/fb.svg";


const Header = () => {

    const menuItems: string[] = [
        "Home",
        "About Us",
        "Case Studies",
        "Technologies",
        "Techno School",
        "Services"
    ];


    return (
<header className="py-6 relative z-[9] max-xl:py-[20px]">
    <div className="max-w-[1680px] mx-auto px-5">
        <div className="flex items-center justify-between gap-5">
            {/* Logo */}
            <div className="flex w-[183px] max-xl:w-[150px]">
                <a href="/">
                    <img src={logo} alt="logo" />
                </a>
            </div>
            {/* Right Section */}
            <div className="flex items-center gap-[30px] max-xl:gap-[20px]">
                {/* Menu */}
                <nav>
                    <ul className="flex items-center list-none p-3 rounded-full gap-[5px]">
                        {menuItems.map((item: string, index: number) => (
                        <li key={index} className="flex"> <a href="#" className=" font-normal text-[20px] leading-[160%] text-[#111111]/80 px-6 py-2 rounded-full hover:bg-[#eef6fb] hover:text-[#111111] transition-all duration-300 max-xxl:text-[18px] max-xxl:leading-[120%] max-xxl:py-[6px] max-xxl:px-[12px] max-xl:text-[16px]" > {item} </a> </li>
                        ))}
                    </ul>
                </nav>
                {/* Social + Button */}
                <div className="flex items-center gap-8 max-xl:gap-[10px]">
                    <ul className="flex items-center gap-3 max-xl:gap-[5px]">
                        <li> <a href="#" className=" flex items-center justify-center w-10 h-10 border border-[#217EB9] rounded-full transition-all duration-300 hover:bg-[#217EB9] group " > <img src={linkedin} alt="linkedin" className=" transition-all duration-300 group-hover:brightness-0 group-hover:invert " /> </a> </li>
                        <li> <a href="#" className=" flex items-center justify-center w-10 h-10 border border-[#217EB9] rounded-full transition-all duration-300 hover:bg-[#217EB9] group " > <img src={instagram} alt="instagram" className=" transition-all duration-300 group-hover:brightness-0 group-hover:invert " /> </a> </li>
                        <li> <a href="#" className=" flex items-center justify-center w-10 h-10 border border-[#217EB9] rounded-full transition-all duration-300 hover:bg-[#217EB9] group " > <img src={facebook} alt="facebook" className=" transition-all duration-300 group-hover:brightness-0 group-hover:invert " /> </a> </li>
                    </ul>
                    {/* Contact Button */}
                    <div>
                        <a href="#" className=" px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] font-medium text-[18px] text-white transition-all duration-300 max-xl:px-[15px]" >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</header>
);
};


export default Header;