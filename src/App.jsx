import {  useState, useEffect } from "react";
import{BarChart,Bar,XAxis,YAxis,Tooltip} from "recharts";

function App(){

  const[bill, setbill] = useState("");
  const[people, setPeople] = useState("");
  const[tip, setTip] = useState(0);
  const[history, setHistory] = useState(() => {
  const saved = localStorage.getItem("history");
  return saved ? JSON.parse(saved) : [];
});
  const [result,setResult] = useState(null);

  useEffect(() => {
    localStorage.setItem('history',JSON.stringify(history));
  },[history]);

  function calculate(){
   const tipAmount = (bill * tip) / 100;
   const totalWithTip = parseFloat(bill) + tipAmount;
   const perPerson = totalWithTip / people;
 
  setResult({ 
   tipAmount: tipAmount.toFixed(2), 
   totalWithTip: totalWithTip.toFixed(2), 
   perPerson: perPerson.toFixed(2) 
   });
   setHistory([...history, {
   bill: parseFloat(bill),
   totalWithTip: parseFloat(totalWithTip.toFixed(2)),
   perPerson: parseFloat(perPerson.toFixed(2)),
   date: new Date().toLocaleDateString()
   }]);
  }

  return(
    <div className="min-h-screen bg-grey-100 p-6">
       <h1 className="text-3xl text-center font-bold mb-6">split the bill</h1>

      <div className="bg-white rounded-2xl p-6 max-w-md mx-auto">
        <div className="mb-4">
          <label className="block font-semibold mb-1">total bill</label>
          <input type="number" value={bill} onChange={(e) => setbill(e.target.value)} placeholder="bill amount" 
          className="w-full border rounded-lg p-2"/>
           

        </div>
         
        <div className="mb-4">
          <label className="block font-semibold mb-1">Number of People</label>
          <input
            type="number"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            placeholder="Enter number of people"
            className="w-full border rounded-lg p-2"
          />
        </div> 

        <div className="mb-4">
          <label className="block font-semibold mb-1">Tip: {tip}%</label>
          <input
            type="range"
            min="0"
            max="30"
            value={tip}
            onChange={(e) => setTip(e.target.value)}
            className="w-full"
          />
        </div> 
        <button onClick={calculate} style={{padding: "10px 60px",borderRadius: "32px", background:"aqua"}}>calculate</button>
       </div>
       
       {result && (
        <div className="bg-white rounded-2xl shadow-md p-6 max-w-md mx-auto mt-6">
          <h2 className="text-xl font-bold mb-4 text-center">Result</h2>
          <div className="flex justify-between mb-2">
            <span>Tip Amount:</span>
            <span className="font-bold text-green-500">₹{result.tipAmount}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Total with Tip:</span>
            <span className="font-bold text-blue-500">₹{result.totalWithTip}</span>
          </div>
          <div className="flex justify-between">
            <span>Per Person:</span>
            <span className="font-bold text-purple-500">₹{result.perPerson}</span>
          </div>
        </div>
      )}
    
          
      {history.length > 0 && (
        <div className="bg-white rounded-2xl shadow-md p-6 max-w-md mx-auto mt-6">
          <h2 className="text-xl font-bold mb-4 text-center">spending history</h2>
          <BarChart width={400} height={300} data={history}>
            <XAxis dataKey="date"/>
            <YAxis/>
            <Tooltip/>
            <Bar dataKey="totalWithTip" fill="#8884d8"/>
          </BarChart>
         
        </div>

      )}
    </div>
  );
}
       
 


export default App;