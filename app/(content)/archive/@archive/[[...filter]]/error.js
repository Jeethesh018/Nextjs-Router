"use client"

const error = ({error}) => {
  return (
    <div id="error">
       <h2>An error Occured</h2>
       <p>{error}</p>
    </div>
  )
}

export default error
