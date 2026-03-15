import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {format} from 'date-fns'
import AppointmentItem from '../AppointmentItem'
import './index.css'

class Appointments extends Component {
  state = {
    appointmentsList: [],
    titleInput: '',
    dateInput: '',
    isFilterActive: false,
  }

  onChangeTitleInput = event => {
    this.setState({titleInput: event.target.value})
  }

  onChangeDateInput = event => {
    this.setState({dateInput: event.target.value})
  }

  onAddAppointment = event => {
    event.preventDefault()

    const {titleInput, dateInput} = this.state

    if (titleInput !== '' && dateInput !== '') {
      const formattedDate = format(new Date(dateInput), 'dd MMMM yyyy, EEEE')

      const newAppointment = {
        id: uuidv4(),
        title: titleInput,
        date: formattedDate,
        isStarred: false,
      }

      this.setState(prevState => ({
        appointmentsList: [...prevState.appointmentsList, newAppointment],
        titleInput: '',
        dateInput: '',
      }))
    }
  }

  toggleIsStarred = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(each => {
        if (each.id === id) {
          return {...each, isStarred: !each.isStarred}
        }
        return each
      }),
    }))
  }

  onFilter = () => {
    this.setState(prevState => ({
      isFilterActive: !prevState.isFilterActive,
    }))
  }

  getFilteredAppointments = () => {
    const {appointmentsList, isFilterActive} = this.state

    if (isFilterActive) {
      return appointmentsList.filter(each => each.isStarred)
    }

    return appointmentsList
  }

  render() {
    const {titleInput, dateInput, isFilterActive} = this.state
    const filteredList = this.getFilteredAppointments()

    const filterClassName = isFilterActive ? 'active-filter' : 'filter'

    return (
      <div className="app-container">
        <div className="appointments-container">
          <div className="top-container">
            <form className="form" onSubmit={this.onAddAppointment}>
              <h1>Add Appointment</h1>

              <label htmlFor="title">TITLE</label>
              <input
                id="title"
                type="text"
                placeholder="Title"
                value={titleInput}
                onChange={this.onChangeTitleInput}
              />

              <label htmlFor="date">DATE</label>
              <input
                id="date"
                type="date"
                value={dateInput}
                onChange={this.onChangeDateInput}
              />

              <button type="submit" className="add-btn">
                Add
              </button>
            </form>

            <img
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
              className="appointments-img"
            />
          </div>

          <hr />

          <div className="appointments-header">
            <h2>Appointments</h2>

            <button
              type="button"
              className={filterClassName}
              onClick={this.onFilter}
            >
              Starred
            </button>
          </div>

          <ul className="appointments-list">
            {filteredList.map(each => (
              <AppointmentItem
                key={each.id}
                appointmentDetails={each}
                toggleIsStarred={this.toggleIsStarred}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appointments
