import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export function Contact() {
  return (
    <section id="contact" className="bg-white py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800">
              Contact Us
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-blue-800">
              Get in Touch with Our Team
            </h2>
            <p className="max-w-[700px] text-gray-600 md:text-xl">
              Have questions about our products or services? Our experts are ready to help.
            </p>
          </div>
        </div>
        
        <div className="flex justify-center my-8">
          <div className="rounded-lg overflow-hidden shadow-xl w-full max-w-4xl">
            <ImagePlaceholder 
              category="building" 
              width={1200}
              height={400}
              text="Chemi Net headquarters in Cairo"
            />
          </div>
        </div>
        
        <div className="grid gap-8 lg:grid-cols-2 mt-12">
          <Card className="overflow-hidden border border-blue-200 shadow-md">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-xl font-bold text-blue-800">Send Us a Message</h3>
              <form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-700">
                      Name
                    </label>
                    <Input id="name" placeholder="Your name" required />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email
                    </label>
                    <Input id="email" type="email" placeholder="Your email" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-gray-700">
                    Subject
                  </label>
                  <Input id="subject" placeholder="Message subject" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-700">
                    Message
                  </label>
                  <Textarea id="message" placeholder="Your message" rows={5} required />
                </div>
                <Button className="w-full bg-blue-800 hover:bg-blue-700" type="submit">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
          
          <div className="space-y-8">
            <Card className="overflow-hidden border border-blue-200 shadow-md">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-blue-800">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-blue-800 mt-1"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-gray-600">123 Chemical Street, Industrial Zone, Cairo, Egypt</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-blue-800 mt-1"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-gray-600">+20 2 1234 5678</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-blue-800 mt-1"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </svg>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-600">info@cheminet.com</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="overflow-hidden border border-blue-200 shadow-md">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-blue-800">Business Hours</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <p className="text-gray-600">Monday - Thursday</p>
                    <p className="font-medium">8:30 AM - 5:00 PM</p>
                  </div>
                  <div className="flex justify-between">
                    <p className="text-gray-600">Friday</p>
                    <p className="font-medium">8:30 AM - 1:00 PM</p>
                  </div>
                  <div className="flex justify-between">
                    <p className="text-gray-600">Saturday</p>
                    <p className="font-medium">9:00 AM - 2:00 PM</p>
                  </div>
                  <div className="flex justify-between">
                    <p className="text-gray-600">Sunday</p>
                    <p className="font-medium">Closed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}