const Page = () => {
  const count = [1, 2, 3, 4, 5, 6, 7]
  return (
    <div className={`self-center flex gap-10 justify-center items-center`}>
    {count.map((num) => {
      return(
        <span 
          key={num} 
          className={
            `w-12.5 h-75 bg-background animate-customLoading 
            nth-[1]:animation-delay-0 nth-[2]:animation-delay-200 nth-[3]:animation-delay-400 nth-[4]:animation-delay-600
            nth-[5]:animation-delay-800 nth-[6]:animation-delay-1000 nth-[7]:animation-delay-1200 nth-[8]:animation-delay-1400`
          }
        />
      );
    })}
    </div>
  )
}

export default Page;