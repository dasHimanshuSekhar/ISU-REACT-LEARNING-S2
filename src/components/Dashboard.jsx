function Dashboard() {
  return (
    <div>
      <br/>
      <h1>Users Dashboard:</h1>
      <UserProfile1 age={25} isAdmin={true} />
      <UserProfile2 age={30} isAdmin={false} />
      <UserProfile3 age={22} isAdmin={true} />
    </div>
  )
}

function UserProfile1({ age, isAdmin }) {
  return (
    <div style={{ backgroundColor: '#230431', padding: '10px', margin: '10px 0' }}>
      <p>Age of Rohit is {age}</p>
      <p>Is Rohit an admin? {isAdmin ? 'Yes' : 'No'}</p>
    </div>
  )
}

function UserProfile2({ age, isAdmin }) {
  return (
    <div style={{ backgroundColor: '#233104', padding: '10px', margin: '10px 0' }}>
      <p>Age of Manish is {age}</p>
      <p>Is Manish an admin? {isAdmin ? 'Yes' : 'No'}</p>
    </div>
  )
}

function UserProfile3({ age, isAdmin }) {
  return (
    <div style={{ backgroundColor: '#043123', padding: '10px', margin: '10px 0' }}>
      <p>Age of Debashish is {age}</p>
      <p>Is Debashish an admin? {isAdmin ? 'Yes' : 'No'}</p>
    </div>
  )
}

export default Dashboard