# Senior move notes

Takes about a minute. Fill one in after each senior community move, either in or out.
Skip anything you don't know.

**Do not write down client names, unit numbers, or health details.**

- Community:
- Move date:
- Moving in or out:
- Apartment type and size (for example, one bedroom, 650 sq ft):
- Where the truck parked:
- Which entrance we used:
- Elevator (reserved? time limit? padding required?):
- Allowed move hours:
- Certificate of insurance required? (Y/N, and who it goes to):
- Rough walk from truck to door:
- What furniture fit well:
- What didn't fit:
- Anything unusual or worth warning the next family about:
- OK to use as an anonymous story on the website? (Y/N)

## Publishing a community page

A page can go live once we have:

1. Apartment sizes
2. At least three access facts (parking, entrance, elevator, hours, insurance, or walk)
3. At least one anonymous move story or question specific to that community

Add the details to `src/data/seniorCommunities.ts` and change `status` to `"published"`.
The build stops if any of the three are missing.
