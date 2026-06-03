import { Application } from "@hotwired/stimulus"
import { registerShadcnControllers } from "shadcn-rails-stimulus"

const application = Application.start()
registerShadcnControllers(application)

// Configure Stimulus development experience
application.debug = false
window.Stimulus   = application

export { application }
