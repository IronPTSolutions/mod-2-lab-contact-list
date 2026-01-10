import { Controller, useForm } from 'react-hook-form';
import * as ContactsService from "../../../services/contacts-service";
import Select from 'react-select';
import { useNavigate } from 'react-router';


const validations = {
  firstName: { required: 'Name is required' },
  lastName: { required: 'Last name is required' },
  email: { required: 'Email is required' },
  phoneNumber: { required: 'Phone number is required' },
  dateOfBirth: {}
}

const categoryOptions = [
  { value: 'work', label: 'work' },
  { value: 'friends', label: 'friends' },
  { value: 'uni', label: 'uni' },
  { value: 'family', label: 'family' },
]

function ContactForm({ className = '' }) {
  const { register, handleSubmit, watch, control, reset, formState: { isValid, errors } } = useForm({ mode: 'all' });
  const navigate = useNavigate();

  const handleCreateContact = async (contact) => {
    try {
      await ContactsService.create(contact);
      reset();
      navigate('/');
    } catch (error) {
      const { status } = error;
      if (status === 400) {
        const { errors, message } = error.response?.data || {};
        console.error(message);
        Object.keys(errors)
          .forEach((inputName) => {
            setError(inputName, { type: 'custom', message: errors[inputName] })
          })
      }
    }
  }

  const email = watch('email');
  return (
    <form onSubmit={handleSubmit(handleCreateContact)} className={className}>
      {email && (
        <img src={`https://i.pravatar.cc/150?u=${email}`} className="img-fluid rounded-circle mb-2" alt={email} style={{ maxHeight: '75px', maxWidth: '75px' }} />
      )}

      <div className="row g-1">

        {/* NAME */}
        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
          <div className="input-group">
            <span className="input-group-text">Name</span>
            <input type="text" className={`form-control ${errors.firstName ? 'is-invalid' : ''}`} {...register('firstName', validations.firstName)} />
            {errors.firstName && (<div className="invalid-feedback">{errors.firstName.message}</div>)}
          </div>
        </div>
        

        {/* LAST NAME */}
        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
          <div className="input-group">
            <span className="input-group-text">Last name</span>
            <input type="text" className={`form-control ${errors.lastName ? 'is-invalid' : ''}`} {...register('lastName', validations.lastName)} />
            {errors.lastName && (<div className="invalid-feedback">{errors.lastName.message}</div>)}
          </div>
        </div>

      </div>

      <div className='row g-1 mt-1'>
        
        {/* EMAIL */}
        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
          <div className="input-group">
            <span className="input-group-text"><i className='fa fa-envelope fa-fw'></i></span>
            <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} {...register('email', validations.email)} />
            {errors.email && (<div className="invalid-feedback">{errors.email.message}</div>)}
          </div>
        </div>
        

        {/* PHONE NUMBER */}
        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
          <div className="input-group">
            <span className="input-group-text"><i className='fa fa-phone fa-fw'></i></span>
            <input type="text" className={`form-control ${errors.phoneNumber ? 'is-invalid' : ''}`} {...register('phoneNumber', validations.phoneNumber)} />
            {errors.phoneNumber && (<div className="invalid-feedback">{errors.phoneNumber.message}</div>)}
          </div>
        </div>
        

        {/* BDAY */}
        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
          <div className="input-group">
            <span className="input-group-text"><i className='fa fa-birthday-cake fa-fw'></i></span>
            <input type="date" className={`form-control ${errors.dateOfBirth ? 'is-invalid' : ''}`} {...register('dateOfBirth', validations.dateOfBirth)} />
            {errors.dateOfBirth && (<div className="invalid-feedback">{errors.dateOfBirth.message}</div>)}
          </div>
        </div>

        {/* CATEGORIES */}
        <div className="col-12 col-sm-6 col-md-6 col-lg-3">
          <div className="input-group">
            <span className="input-group-text"><i className='fa fa-tags fa-fw'></i></span>
            <Controller
              control={control}
              name="categories"
              render={({ field: { value, onChange } }) => (
                <Select
                  className={`form-control ${errors.categories ? 'is-invalid' : ''}`}
                  options={categoryOptions}
                  value={categoryOptions.filter(option => value?.includes(option.value))}
                  onChange={(options) => onChange(options.map((option) => option.value))}
                  isMulti={true}
                  styles={{
                    container: (base) => ({
                      ...base,
                      padding: 0,
                      border: 0
                    }),
                    control: (base) => ({
                      ...base,
                      borderRadius: ' 0 4px 4px 0'
                    })
                  }}
                />
              )}
            />
            {errors.categories && (<div className="invalid-feedback">{errors.categories.message}</div>)}
          </div>
        </div>

      </div>

      <div className="d-grid mt-2">
        <button type="submit" className='btn btn-primary'>Create Contact</button>
      </div>
      
    </form>
  )
}

export default ContactForm;