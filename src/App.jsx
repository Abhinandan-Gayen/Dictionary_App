import React, { useEffect, useState } from 'react';
import Header from './Components/Header';
import Search from './Components/Search';
import Result from './Components/Result';
import Footer from './Components/Footer';
import { HashLoader } from "react-spinners";

const App = () => {
  const [GetData, setGetData] = useState("")
  const [lodding, setlodding] = useState(false)
  const [post, setPost] = useState(null)
  useEffect(() => {
    if (!GetData) return;
    setlodding(true);
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/En/${GetData}`)
      .then((res) => res.json())
      .then((data) => setPost(data))
      .catch((err) => console.log(err))
      .finally(() => (setlodding(false)))
  }, [GetData])
  if (lodding) {
    return (
      <div className=' bg-black flex justify-center pt-[300px] h-[100vh]'>
        <HashLoader
          color="#00ffdf"
          size={50}
        />
      </div>
    )
  }
  return (
    <div className='min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-900 via-purple-900 to-black'>
      <div className='w-full max-w-2xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-6 md:p-6 text-white'>
        <Header />
        <Search inputValue={setGetData} />
        <Result DataValue = {post}/>
        <Footer />
      </div>
    </div>
  );
};

export default App;