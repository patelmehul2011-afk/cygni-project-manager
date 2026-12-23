
import React, { useState } from "react";

const initialTasks = [
  { id: 1, name: "Production Planning Review", owner: "Manager", status: "In Progress" },
  { id: 2, name: "Employee Onboarding", owner: "Supervisor", status: "Pending" },
  { id: 3, name: "Weekly Department Report", owner: "Employee", status: "Completed" }
];

export default function App() {
  const [lang, setLang] = useState("EN");
  const [employee, setEmployee] = useState("");
  const [password, setPassword] = useState("");
  const [logged, setLogged] = useState(false);
  const [page, setPage] = useState("Dashboard");
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [role, setRole] = useState("Employee");

  const gu = lang === "GU";
  const tr = (en, gj) => gu ? gj : en;

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, {
      id: Date.now(),
      name: newTask,
      owner: role,
      status: "Pending"
    }]);
    setNewTask("");
  };

  const card = {
    background: "white",
    padding: 20,
    borderRadius: 14,
    marginBottom: 14,
    boxShadow: "0 3px 15px #0000000a"
  };

  const btn = {
    padding: "12px 16px",
    border: 0,
    borderRadius: 9,
    background: "#1c355b",
    color: "white",
    cursor: "pointer"
  };

  if (!logged) return (
    <div style={{
      minHeight: "100vh", background: "#101b33",
      display: "grid", placeItems: "center", padding: 20
    }}>
      <div style={{
        background: "white", padding: 30, borderRadius: 20,
        width: "100%", maxWidth: 380, boxSizing: "border-box"
      }}>
        <h1 style={{color:"#182f53",textAlign:"center"}}>◆ CYGNI</h1>
        <h3 style={{textAlign:"center",letterSpacing:2}}>PROJECT MANAGER</h3>
        <p style={{textAlign:"center",color:"#718096"}}>
          {tr("Welcome to your workspace","તમારા વર્કસ્પેસમાં સ્વાગત છે")}
        </p>
        <input
          placeholder="Employee ID"
          value={employee}
          onChange={e=>setEmployee(e.target.value)}
          style={{width:"100%",padding:14,boxSizing:"border-box",marginBottom:12}}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e=>setPassword(e.target.value)}
          style={{width:"100%",padding:14,boxSizing:"border-box",marginBottom:15}}
        />
        <button style={{...btn,width:"100%"}} onClick={()=>{
          if(employee.trim() && password.trim()) setLogged(true);
        }}>
          LOGIN →
        </button>
        <button style={{...btn,width:"100%",marginTop:12,background:"#64748b"}}
          onClick={()=>setLang(gu?"EN":"GU")}>
          {gu?"English":"ગુજરાતી"}
        </button>
        <p style={{fontSize:11,textAlign:"center",color:"#999"}}>
          VERSION 2.0 PROTOTYPE
        </p>
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight:"100vh",background:"#f1f4f9",
      color:"#17243b",fontFamily:"Arial"
    }}>
      <header style={{
        background:"#101b33",color:"white",padding:18,
        display:"flex",justifyContent:"space-between",alignItems:"center"
      }}>
        <b>◆ CYGNI</b>
        <button style={btn} onClick={()=>setLang(gu?"EN":"GU")}>
          {lang}
        </button>
      </header>

      <div style={{display:"flex",flexWrap:"wrap"}}>
        <nav style={{
          background:"#172944",padding:15,width:190,
          display:"flex",flexDirection:"column",gap:9
        }}>
          {["Dashboard","Projects","My Tasks","Team","Reports"].map(item=>(
            <button key={item}
              onClick={()=>setPage(item)}
              style={{
                ...btn,
                background:page===item?"#42618d":"transparent",
                textAlign:"left"
              }}>
              {item}
            </button>
          ))}
          <button style={{...btn,marginTop:15,background:"#9b3945"}}
            onClick={()=>setLogged(false)}>
            Logout
          </button>
        </nav>

        <main style={{
          flex:1,minWidth:260,padding:20,boxSizing:"border-box"
        }}>
          <p style={{color:"#718096"}}>CYGNI / {page.toUpperCase()}</p>
          <h2>{tr("Welcome","નમસ્તે")}, {employee}</h2>
          <p>{tr("Business Management Workspace","બિઝનેસ મેનેજમેન્ટ વર્કસ્પેસ")}</p>

          {page==="Dashboard" && <>
            <div style={{
              display:"grid",
              gridTemplateColumns:"repeat(auto-fit,minmax(125px,1fr))",
              gap:12,marginTop:22
            }}>
              {[
                ["ACTIVE PROJECTS","12"],
                ["OPEN TASKS",String(tasks.filter(t=>t.status!=="Completed").length)],
                ["COMPLETED",String(tasks.filter(t=>t.status==="Completed").length)],
                ["TEAM MEMBERS","248"]
              ].map(([label,value])=>(
                <div key={label} style={card}>
                  <small>{label}</small>
                  <h2>{value}</h2>
                </div>
              ))}
            </div>
          </>}

          {(page==="Dashboard" || page==="My Tasks" || page==="Projects") && (
            <section style={{...card,marginTop:15}}>
              <h3>{page==="Projects"?"Projects":"Recent Tasks"}</h3>
              {tasks.map(task=>(
                <div key={task.id} style={{
                  borderTop:"1px solid #eee",padding:"13px 0"
                }}>
                  <b>{task.name}</b>
                  <p style={{color:"#64748b",fontSize:13}}>
                    {task.owner} · {task.status}
                  </p>
                  <button style={btn} onClick={()=>{
                    setTasks(tasks.map(t=>t.id===task.id
                      ? {...t,status:t.status==="Completed"?"Pending":"Completed"}
                      : t));
                  }}>
                    {task.status==="Completed"?"Reopen":"Complete"}
                  </button>
                </div>
              ))}
              {page!=="My Tasks" && (
                <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:15}}>
                  <input value={newTask}
                    onChange={e=>setNewTask(e.target.value)}
                    placeholder="New task name"
                    style={{flex:1,minWidth:130,padding:12}}
                  />
                  <button style={btn} onClick={addTask}>+ Add Task</button>
                </div>
              )}
            </section>
          )}

          {page==="Team" && (
            <div style={card}>
              <h3>Organization Hierarchy</h3>
              {["Manager","Supervisor","Employee"].map(x=><p key={x}>◆ {x}</p>)}
              <select value={role} onChange={e=>setRole(e.target.value)}>
                <option>Employee</option>
                <option>Supervisor</option>
                <option>Manager</option>
              </select>
              <p>Current demo role: {role}</p>
            </div>
          )}

          {page==="Reports" && (
            <div style={card}>
              <h3>Task Performance</h3>
              <p>Total Tasks: {tasks.length}</p>
              <p>Completed: {tasks.filter(t=>t.status==="Completed").length}</p>
              <p>Pending: {tasks.filter(t=>t.status==="Pending").length}</p>
              <p>In Progress: {tasks.filter(t=>t.status==="In Progress").length}</p>
            </div>
          )}

          <footer style={{textAlign:"center",marginTop:35,color:"#8995a8"}}>
            © CYGNI PROJECT MANAGER · V2.0
          </footer>
        </main>
      </div>
    </div>
  );
}
