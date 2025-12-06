const element = (
  <div className='bg-container'>
    <h1 className='heading'>Super Over League</h1>
    <div className='images-container'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/rcb-img.png'
        className='team-logo'
        alt='rcb'
      />
      <img
        src='https://assets.ccbp.in/frontend/react-js/csk-img.png'
        className='team-logo'
        alt='csk'
      />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
