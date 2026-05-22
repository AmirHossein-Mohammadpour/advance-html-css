const Page = () => {
  return (
    <main className={`h-full`}>
      <section className={`w-full h-full relative`}>
        <div 
          id="layer1" 
          className={
            `absolute left-[50%] top-[50%] z-50 translate-[-50%] w-150 h-100 bg-[url("public/images/2.jpg")] bg-center hover:shadow-2xl shadow-[#0008] transition-all duration-2000 peer`
          }
        ></div>
        <div id="layer2" className={`w-full h-full bg-[url("public/images/2.jpg")] bg-center peer-hover:blur-md transition-all duration-2000`}></div>
      </section>
    </main>
  )
}

export default Page;