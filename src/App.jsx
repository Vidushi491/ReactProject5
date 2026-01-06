import axios from 'axios'
const App = () => {
  const getData = async() => {
    const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=100')
    console.log(response.data);
  }
  return (
    <div className='bg-black h-screen p-4 text-white'>
      <button 
      onClick={getData}
      className = "bg-green-600 active:scale-95 mh-3 py-5 roundede text-white">
        Get Data
      </button>
    </div>
  )
}

export default App