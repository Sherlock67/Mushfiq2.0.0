import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT_EMAIL, EmailService, MIN_FILL_MS } from '../../core/email.service';

type StatusState = 'pending' | 'success' | 'error' | '';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-contact',
  templateUrl: './contact.html',
})
export class Contact {
  private readonly emailService = inject(EmailService);

  protected readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    subject: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    /** honeypot: real visitors never see or fill this */
    website: new FormControl('', { nonNullable: true }),
  });

  protected readonly wasValidated = signal(false);
  protected readonly sending = signal(false);
  protected readonly status = signal<{ message: string; state: StatusState }>({ message: '', state: '' });

  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    const formElement = event.target as HTMLFormElement;
    const value = this.form.getRawValue();

    if (value.website !== '') {
      // a bot filled the honeypot: pretend it worked, send nothing
      this.form.reset();
      this.setStatus('Thanks! Your message has been sent.', 'success');
      return;
    }

    if (Date.now() - this.emailService.loadedAt < MIN_FILL_MS) {
      this.setStatus('That was a little too quick - please try again.', 'error');
      return;
    }

    const waitMs = this.emailService.cooldownRemainingMs();
    if (waitMs > 0) {
      this.setStatus(
        `You have just sent a message. Please wait ${Math.ceil(waitMs / 1000)} seconds before sending another.`,
        'error',
      );
      return;
    }

    // rely on the browser's own constraint validation, as well as the form's validators
    this.wasValidated.set(true);
    if (!formElement.checkValidity() || this.form.invalid) {
      formElement.reportValidity();
      this.setStatus('Please fill in all fields with a valid email address.', 'error');
      return;
    }

    this.sending.set(true);
    this.setStatus('Sending your message...', 'pending');

    try {
      await this.emailService.send({
        name: value.name.trim(),
        email: value.email.trim(),
        subject: value.subject.trim(),
        message: value.message.trim(),
      });
      this.form.reset();
      this.wasValidated.set(false);
      this.setStatus('Thanks! Your message has been sent.', 'success');
    } catch (error) {
      console.error('Contact form failed:', error);
      this.setStatus(
        `Sorry, the message could not be sent. Please email me directly at ${CONTACT_EMAIL}.`,
        'error',
      );
    } finally {
      this.sending.set(false);
    }
  }

  private setStatus(message: string, state: StatusState): void {
    this.status.set({ message, state });
  }
}
