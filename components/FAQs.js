import React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { MessageCircle } from "lucide-react"

const FAQs = () => {
  return (
    <section className="min-h-[50vh] flex flex-col justify-center items-center py-25 bg-white">
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-5">
          Frequently Asked Questions
        </h2>
        <p className="mt-3 text-gray-500 max-w-xl mx-auto mb-10">
          Here are answers to some of the most common questions people ask us.
        </p>
      </div>

      {/* Accordion */}
      <Accordion
        type="single"
        collapsible
        className="w-[90%] lg:w-[65%] space-y-4"
        defaultValue="item-1"
      >
        <AccordionItem
          value="item-1"
          className="rounded-2xl bg-[#f9fbff] shadow-sm overflow-hidden"
        >
          {/* Use grid so: [icon] [question (1fr)] [built-in chevron] */}
          <AccordionTrigger className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-4 text-lg font-semibold text-gray-800 min-h-[64px]">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white flex-shrink-0">
              <MessageCircle size={20} />
            </span>

            <span className="text-left leading-tight">
              Is there a possibility to bring someone to the UK who hasn’t worked in the British army or had no work, but their life is in danger for personal reasons? Is there any chance for them to come here?
            </span>
            {/* Note: do NOT add a second chevron here — the AccordionTrigger renders one for you */}
          </AccordionTrigger>

          {/* Align the content block so it starts under the question text:
              px-left = icon + gap + trigger padding = 80px => pl-20 */}
          <AccordionContent className="pl-20 pr-6 pb-6 text-gray-600 leading-relaxed">
            <p>
              Her family members are not eligible under the current categories.
              However, she can register them with the British embassy in Kabul.
            </p>
            <p>
              It is possible that the government may produce further guidance
              on extended family members and include them in additional
              categories. For now just register them.
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="item-2"
          className="rounded-2xl bg-[#f9fbff] shadow-sm overflow-hidden"
        >
          <AccordionTrigger className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-4 text-lg font-semibold text-gray-800 min-h-[64px]">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white flex-shrink-0">
              <MessageCircle size={20} />
            </span>
            <span className="text-left leading-tight">
              I don’t have a British passport, I have a Slovakian passport, but my husband is a British citizen, is there any possibility for me to bring someone here (UK)?
            </span>
          </AccordionTrigger>
          <AccordionContent className="pl-20 pr-6 pb-6 text-gray-500 leading-relaxed">
            <p>
              She can sponsor her brother. But she must be specific as to what
              type of application she is looking at. Is it just a visit visa or
              any other type? For other types of visas, such as student visa,
              there are specific requirements that her brother must comply with.
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="item-3"
          className="rounded-2xl bg-[#f9fbff] shadow-sm overflow-hidden"
        >
          <AccordionTrigger className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-4 text-lg font-semibold text-gray-800 min-h-[64px]">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white flex-shrink-0">
              <MessageCircle size={20} />
            </span>
            <span className="text-left leading-tight">
              Is there a plan in place to ensure that IDPs (Internally Displaced Person) receive the support they need as soon as they arrive?
            </span>
          </AccordionTrigger>
          <AccordionContent className="pl-20 pr-6 pb-6 text-gray-500 leading-relaxed">
            <p>
              The government will work with stakeholders, including delegated
              departments and local councils, to ensure that Afghans starting
              their lives in the UK and receive the support they need.
            </p>
            <p>
              Refugees have access to health care, English language training,
              employment support, and other essential services to help them
              rebuild their lives.
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="item-4"
          className="rounded-2xl bg-[#f9fbff] shadow-sm overflow-hidden"
        >
          <AccordionTrigger className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-4 text-lg font-semibold text-gray-800 min-h-[64px]">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white flex-shrink-0">
              <MessageCircle size={20} />
            </span>
            <span className="text-left leading-tight">
              What is the British government’s resettlement plan for Afghan refugees?
            </span>
          </AccordionTrigger>
          <AccordionContent className="pl-20 pr-6 pb-6 text-gray-600 leading-relaxed">
            <p>
              The Afghans most in need, including women, girls, and children,
              will be given priority in the UK due to their particular
              vulnerabilities. The resettlement plan in the first year will
              welcome 5,000 Afghan citizens, which in the long term (5 years)
              will reach 20,000 people.
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="item-5"
          className="rounded-2xl bg-[#f9fbff] shadow-sm overflow-hidden"
        >
          <AccordionTrigger className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-4 text-lg font-semibold text-gray-800 min-h-[64px]">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white flex-shrink-0">
              <MessageCircle size={20} />
            </span>
            <span className="text-left leading-tight">
              Are people coming to the UK through unusual immigrant routes, such as small boats, eligible to apply for the resettlement scheme?
            </span>
          </AccordionTrigger>
          <AccordionContent className="pl-20 pr-6 pb-6 text-gray-600 leading-relaxed">
            <p>
              The eligibility of the resettlement scheme is for those who are
              most vulnerable, including women, girls, and children. Those
              arriving in the UK via unusual and difficult routes cannot apply
              for asylum. The British legal position is that people should apply
              for asylum in the first safe country they reach.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  )
}

export default FAQs
