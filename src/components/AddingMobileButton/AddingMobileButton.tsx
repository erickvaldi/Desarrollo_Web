import './AddingMobileButton.scss'
import Button from 'react-bootstrap/Button'

type AddingMobileButtonProps = {
  onClick: () => void
}

function AddingMobileButton({ onClick }: AddingMobileButtonProps) {
  return (
    <div className="adding-mobile-button-wrapper">
      <Button className="adding-mobile-button" onClick={onClick}>
        ADD GOAL
      </Button>
    </div>
  )
}

export default AddingMobileButton