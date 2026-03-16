import { Button } from "@/components/ui/button"

type ContactItem = {
  title: string
  value: string
  icon: React.ReactNode
}

const contactItems: ContactItem[] = [
  {
    title: "Hours",
    value: "24/7 available for Emails and Chat",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
  {
    title: "Location",
    value: "Ut aliquip ex ea commodo consequat.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5"
      >
        <path d="M12 21s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Email",
    value: "xyz@gmail.com",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
]

export default function ContactSection() {
  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* Left Content */}
          <div className="w-full lg:max-w-[440px]">
            <div className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
              CONTACT
            </div>

            <div className="mt-5 space-y-4">
              <h2 className="text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-4xl">
                Get in Touch
              </h2>

              <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-6">
              {contactItems.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    {item.icon}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-6 text-muted-foreground">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className="w-full lg:max-w-[520px]">
            <div className="rounded-2xl bg-muted p-5 sm:p-6 md:p-8">
              <form className="flex flex-col gap-5">
                <div className="flex flex-col gap-5 sm:flex-row">
                  <div className="flex-1">
                    <label
                      htmlFor="firstName"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      First Name*
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      className="h-12 w-full rounded-md border border-border bg-background px-4 text-sm text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>

                  <div className="flex-1">
                    <label
                      htmlFor="lastName"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Last Name*
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      className="h-12 w-full rounded-md border border-border bg-background px-4 text-sm text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-5 sm:flex-row">
                  <div className="flex-1">
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Email*
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="h-12 w-full rounded-md border border-border bg-background px-4 text-sm text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>

                  <div className="flex-1">
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Phone No.*
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      className="h-12 w-full rounded-md border border-border bg-background px-4 text-sm text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Write a Message*
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    className="min-h-[150px] w-full resize-none rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div>
                  <Button type="submit" className="min-w-28 uppercase">
                    Send
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}