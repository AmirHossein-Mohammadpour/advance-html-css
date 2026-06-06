const Page = () => {
  const list = ["۱", "۲", "۳", "۴", "۵"];
  return (
    <div className={`flex justify-center items-center h-full`}>
      <div 
        className={
          `w-90 h-135 p-12 bg-[#2f363e] font-rubik rounded-4xl shadow-myCustom`
        } 
        dir="rtl"
      >
        <div className={`flex flex-col gap-10`}>
          <h1 className={`font-bold text-2xl`}>دوره‌های آرتور</h1>
          <ul className={`flex flex-col gap-5`}>
            {list.map((el)=>{
              return(
                <li 
                  key={el} 
                  className={
                    `flex items-center gap-5 pr-2.5 relative
                    before:content-[""] before:absolute before:left-0  before:bg-red-500 before:w-14 before:h-14 
                    before:rounded-full before:shadow-myCustom2 before:transition-all before:duration-500
                    hover:before:w-full  group`
                  }
                >
                  <div 
                    className={
                      `bg-white text-black w-11 h-11 rounded-full flex justify-center items-center z-10 group-hover:text-white
                      before:content-[""] before:w-11 before:h-11 before:bg-gray-700 before:absolute before:rounded-full before:scale-0 before:transition-all before:duration-500
                      group-hover:before:scale-100 before:-z-1`
                    }
                  >
                    {el}
                  </div>
                  <div className={`z-10`}>
                    <h4>آموزش HTML</h4>
                    <p>رایگان</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Page;
