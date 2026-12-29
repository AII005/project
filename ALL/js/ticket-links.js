// Public sandbox links, indexed by the ticket price in TL and then by quantity.
const TicketLinks = (function () {
    const fixed = {
        150: {
            2: { url: "https://buy.stripe.com/test_7sYaEXdDN5zPeCReqya7C12", linkId: "plink_1UruWKHpkg1TPQ8wECYwbFmi" },
            3: { url: "https://buy.stripe.com/test_eVq9AT8jtbYd0M1ciqa7C1h", linkId: "plink_1UruWxHpkg1TPQ8wbibBV5C7" },
            4: { url: "https://buy.stripe.com/test_fZu3cvczJ6DT2U94PYa7C1v", linkId: "plink_1UruXJHpkg1TPQ8wofeJJJJX" },
            5: { url: "https://buy.stripe.com/test_14A9ATgPZ1jzgKZ6Y6a7C1N", linkId: "plink_1UruXqHpkg1TPQ8wE9LiqZW0" },
            6: { url: "https://buy.stripe.com/test_9B65kD0R1e6lfGVciqa7C1Z", linkId: "plink_1UruY9Hpkg1TPQ8wlVAWIn2S" },
            7: { url: "https://buy.stripe.com/test_aFa4gzgPZ2nDdyN4PYa7C2d", linkId: "plink_1UruYfHpkg1TPQ8wnY5zfotz" },
            8: { url: "https://buy.stripe.com/test_eVq9AT0R14vL1Q5aaia7C2u", linkId: "plink_1UruZ9Hpkg1TPQ8whpBvKxSa" },
            9: { url: "https://buy.stripe.com/test_dRm8wP0R11jzbqF0zIa7C2M", linkId: "plink_1UruZiHpkg1TPQ8wSag1wjAS" },
            10: { url: "https://buy.stripe.com/test_3cI5kD0R18M19ixciqa7C2Y", linkId: "plink_1Urua6Hpkg1TPQ8wIAQ2bIBo" }
        },
        200: {
            2: { url: "https://buy.stripe.com/test_cNifZh43d2nD3Yd2HQa7C11", linkId: "plink_1UruWHHpkg1TPQ8wrBeJidMS" },
            3: { url: "https://buy.stripe.com/test_4gM5kDgPZ0fvdyNbema7C1g", linkId: "plink_1UruWuHpkg1TPQ8wmrEdWgo8" },
            4: { url: "https://buy.stripe.com/test_5kQ9AT6blgeteCR6Y6a7C1s", linkId: "plink_1UruXGHpkg1TPQ8whwdsJ8qw" },
            5: { url: "https://buy.stripe.com/test_eVqcN50R10fv7ap0zIa7C1L", linkId: "plink_1UruXmHpkg1TPQ8wqXfCWcf5" },
            6: { url: "https://buy.stripe.com/test_7sYfZh1V5fapdyN82aa7C1X", linkId: "plink_1UruY5Hpkg1TPQ8wk8rDzSWR" },
            7: { url: "https://buy.stripe.com/test_14A28r43d1jz9ixfuCa7C2b", linkId: "plink_1UruYcHpkg1TPQ8wDXavM8FU" },
            8: { url: "https://buy.stripe.com/test_aFa5kD6bl8M1bqF0zIa7C2s", linkId: "plink_1UruZ6Hpkg1TPQ8whhNOpgBA" },
            9: { url: "https://buy.stripe.com/test_4gM28r57h3rHcuJ1DMa7C2K", linkId: "plink_1UruZeHpkg1TPQ8wpD4UbPs2" },
            10: { url: "https://buy.stripe.com/test_5kQ6oHdDN1jz9ix0zIa7C2X", linkId: "plink_1Urua2Hpkg1TPQ8w035OCrZ3" }
        },
        250: {
            2: { url: "https://buy.stripe.com/test_aFa8wPdDN3rHamBciqa7C10", linkId: "plink_1UruWFHpkg1TPQ8wMnq4vlZT" },
            3: { url: "https://buy.stripe.com/test_eVq6oH0R1fapeCR4PYa7C1f", linkId: "plink_1UruWqHpkg1TPQ8w4q8knPqj" },
            4: { url: "https://buy.stripe.com/test_8x2bJ1arBd2h0M1ciqa7C1w", linkId: "plink_1UruXLHpkg1TPQ8w8j79unVA" },
            5: { url: "https://buy.stripe.com/test_bJe14n57hfapbqF6Y6a7C1H", linkId: "plink_1UruXjHpkg1TPQ8wKxPtKv9g" },
            6: { url: "https://buy.stripe.com/test_aFa28r6bl8M152hciqa7C1V", linkId: "plink_1UruY2Hpkg1TPQ8wSYsv7Iw8" },
            7: { url: "https://buy.stripe.com/test_fZueVdczJ2nD9ixeqya7C2c", linkId: "plink_1UruYdHpkg1TPQ8w0U2uvQI6" },
            8: { url: "https://buy.stripe.com/test_3cI6oH0R1e6l3YdgyGa7C2p", linkId: "plink_1UruZ3Hpkg1TPQ8wfrNqY0pI" },
            9: { url: "https://buy.stripe.com/test_14A4gz6ble6l66lfuCa7C2I", linkId: "plink_1UruZaHpkg1TPQ8woZNRJGcR" },
            10: { url: "https://buy.stripe.com/test_4gM6oH0R18M12U9eqya7C2W", linkId: "plink_1UruZzHpkg1TPQ8wrLoxABvG" }
        },
        300: {
            2: { url: "https://buy.stripe.com/test_28EaEX2Z98M19ix3LUa7C0Z", linkId: "plink_1UruWBHpkg1TPQ8wyu1dDzqQ" },
            3: { url: "https://buy.stripe.com/test_eVq8wPdDN4vL3YdfuCa7C1e", linkId: "plink_1UruWmHpkg1TPQ8ws6F2DsIP" },
            4: { url: "https://buy.stripe.com/test_6oU8wP2Z90fv1Q5dmua7C1u", linkId: "plink_1UruXIHpkg1TPQ8ws1MyoYoY" },
            5: { url: "https://buy.stripe.com/test_eVq9ATczJfapfGVciqa7C1I", linkId: "plink_1UruXlHpkg1TPQ8wx7ZuXLqJ" },
            6: { url: "https://buy.stripe.com/test_5kQ00j1V59Q52U9bema7C20", linkId: "plink_1UruYCHpkg1TPQ8wWCRZ76Vl" },
            7: { url: "https://buy.stripe.com/test_8x24gzeHRe6l9ixgyGa7C2a", linkId: "plink_1UruYZHpkg1TPQ8wmVx8Ia3j" },
            8: { url: "https://buy.stripe.com/test_14A7sL57h6DT1Q54PYa7C2t", linkId: "plink_1UruZ6Hpkg1TPQ8wzqnBbvyD" },
            9: { url: "https://buy.stripe.com/test_3cI00j6ble6l0M1gyGa7C2G", linkId: "plink_1UruZXHpkg1TPQ8we7FfxWa2" },
            10: { url: "https://buy.stripe.com/test_9B67sL2Z99Q50M14PYa7C2U", linkId: "plink_1UruZuHpkg1TPQ8wN98sz0Pv" }
        },
        350: {
            2: { url: "https://buy.stripe.com/test_9B6bJ12Z97HX1Q582aa7C0Y", linkId: "plink_1UruW8Hpkg1TPQ8w77Hx7I2Q" },
            3: { url: "https://buy.stripe.com/test_8x2cN543d1jz9ixbema7C1d", linkId: "plink_1UruWjHpkg1TPQ8wAsPAEJP4" },
            4: { url: "https://buy.stripe.com/test_9B68wP6bl5zPbqFaaia7C1r", linkId: "plink_1UruXFHpkg1TPQ8wdMl1AeMr" },
            5: { url: "https://buy.stripe.com/test_5kQ5kD1V5fapgKZ5U2a7C1F", linkId: "plink_1UruXhHpkg1TPQ8wfpRPyjX1" },
            6: { url: "https://buy.stripe.com/test_fZu3cv43d6DTeCRfuCa7C1Y", linkId: "plink_1UruY7Hpkg1TPQ8wM6UzqxYq" },
            7: { url: "https://buy.stripe.com/test_cNibJ16bld2h66laaia7C28", linkId: "plink_1UruYWHpkg1TPQ8w68pR9k7J" },
            8: { url: "https://buy.stripe.com/test_dRm00j0R18M1gKZ0zIa7C2r", linkId: "plink_1UruZ3Hpkg1TPQ8wFlLemrjw" },
            9: { url: "https://buy.stripe.com/test_5kQ5kD2Z97HXgKZgyGa7C2F", linkId: "plink_1UruZTHpkg1TPQ8wI9tERybC" },
            10: { url: "https://buy.stripe.com/test_bJe7sLgPZ5zP8et5U2a7C2S", linkId: "plink_1UruZqHpkg1TPQ8wcbx6Hsrt" }
        },
        400: {
            2: { url: "https://buy.stripe.com/test_eVq9AT57h6DT52hbema7C0W", linkId: "plink_1UruW5Hpkg1TPQ8wuiehK3Yr" },
            3: { url: "https://buy.stripe.com/test_28E4gzeHRbYd8eteqya7C1c", linkId: "plink_1UruWgHpkg1TPQ8wYDmKo9yh" },
            4: { url: "https://buy.stripe.com/test_14A9ATbvF1jz1Q5ciqa7C1q", linkId: "plink_1UruXCHpkg1TPQ8wPMOmROMO" },
            5: { url: "https://buy.stripe.com/test_aFacN5gPZ3rH0M12HQa7C1D", linkId: "plink_1UruXdHpkg1TPQ8wtosCROyN" },
            6: { url: "https://buy.stripe.com/test_3cI8wParB7HX2U90zIa7C1W", linkId: "plink_1UruY4Hpkg1TPQ8wxKSCv9x5" },
            7: { url: "https://buy.stripe.com/test_cNi6oHgPZe6l9ix2HQa7C2g", linkId: "plink_1UruYlHpkg1TPQ8wTZW3FiRa" },
            8: { url: "https://buy.stripe.com/test_fZu6oHgPZ8M1eCR96ea7C2o", linkId: "plink_1UruZ0Hpkg1TPQ8wecQvlFWp" },
            9: { url: "https://buy.stripe.com/test_00wbJ19nxbYdgKZdmua7C2E", linkId: "plink_1UruZRHpkg1TPQ8w8BtpZY6t" },
            10: { url: "https://buy.stripe.com/test_14A14n0R1get0M1dmua7C2V", linkId: "plink_1UruZxHpkg1TPQ8wLhDKDKig" }
        },
        450: {
            2: { url: "https://buy.stripe.com/test_dRmdR9gPZbYd3Yddmua7C0U", linkId: "plink_1UruW1Hpkg1TPQ8wIBsu5XFS" },
            3: { url: "https://buy.stripe.com/test_5kQfZhfLV7HX2U93LUa7C1a", linkId: "plink_1UruWdHpkg1TPQ8w9lDTNNuu" },
            4: { url: "https://buy.stripe.com/test_28E5kD57h6DT9ixfuCa7C1p", linkId: "plink_1UruXAHpkg1TPQ8w00F04BRz" },
            5: { url: "https://buy.stripe.com/test_9B6cN5dDNe6lcuJ2HQa7C1J", linkId: "plink_1UruXlHpkg1TPQ8wMBTFLtTK" },
            6: { url: "https://buy.stripe.com/test_bJe14n2Z9fap66l82aa7C1U", linkId: "plink_1UruY0Hpkg1TPQ8wlH7acuxX" },
            7: { url: "https://buy.stripe.com/test_eVq4gz8jtbYdgKZdmua7C2e", linkId: "plink_1UruYgHpkg1TPQ8wIcx1xkad" },
            8: { url: "https://buy.stripe.com/test_aFa4gz2Z9fap0M11DMa7C2l", linkId: "plink_1UruYvHpkg1TPQ8w7mCyTd4v" },
            9: { url: "https://buy.stripe.com/test_dRm9ATeHRbYd52h5U2a7C2C", linkId: "plink_1UruZNHpkg1TPQ8w340AySAC" },
            10: { url: "https://buy.stripe.com/test_28E28reHR7HXdyNciqa7C2T", linkId: "plink_1UruZtHpkg1TPQ8wp092ztTs" }
        },
        500: {
            2: { url: "https://buy.stripe.com/test_bJe28rbvFe6ldyNgyGa7C0S", linkId: "plink_1UruVwHpkg1TPQ8wFc5anzjo" },
            3: { url: "https://buy.stripe.com/test_9B65kD6bld2h9ixfuCa7C19", linkId: "plink_1UruWZHpkg1TPQ8wU4dceokv" },
            4: { url: "https://buy.stripe.com/test_6oU9AT2Z98M17ap1DMa7C1m", linkId: "plink_1UruX6Hpkg1TPQ8wIyd1imTN" },
            5: { url: "https://buy.stripe.com/test_9B6fZhbvFfap52hbema7C1G", linkId: "plink_1UruXiHpkg1TPQ8wAMWLhanD" },
            6: { url: "https://buy.stripe.com/test_cNiaEXeHR6DT7apgyGa7C1R", linkId: "plink_1UruXwHpkg1TPQ8wY5kf65Et" },
            7: { url: "https://buy.stripe.com/test_9B64gz8jt0fvfGV96ea7C29", linkId: "plink_1UruYZHpkg1TPQ8wwhEBpqZm" },
            8: { url: "https://buy.stripe.com/test_6oUbJ157h7HXeCRciqa7C2k", linkId: "plink_1UruYtHpkg1TPQ8wv72KqIHk" },
            9: { url: "https://buy.stripe.com/test_7sY7sL9nxd2hbqFdmua7C2z", linkId: "plink_1UruZKHpkg1TPQ8waUAEXWi2" },
            10: { url: "https://buy.stripe.com/test_7sY3cv0R16DT9ix4PYa7C2R", linkId: "plink_1UruZqHpkg1TPQ8wckI5SDhD" }
        },
        550: {
            2: { url: "https://buy.stripe.com/test_eVqeVd57h5zPeCRfuCa7C0R", linkId: "plink_1UruVtHpkg1TPQ8wKnGyMvBz" },
            3: { url: "https://buy.stripe.com/test_8x2fZhgPZ9Q5cuJbema7C16", linkId: "plink_1UruWWHpkg1TPQ8wsYPcCvN0" },
            4: { url: "https://buy.stripe.com/test_6oU6oH57h7HXamB0zIa7C1n", linkId: "plink_1UruX7Hpkg1TPQ8wzlow3H7c" },
            5: { url: "https://buy.stripe.com/test_dRm6oH6blaU90M10zIa7C1E", linkId: "plink_1UruXfHpkg1TPQ8wxm5zGkNC" },
            6: { url: "https://buy.stripe.com/test_6oU5kDarBd2h1Q5aaia7C1S", linkId: "plink_1UruXyHpkg1TPQ8wxWAKbL6Q" },
            7: { url: "https://buy.stripe.com/test_eVqfZh6blgeteCR5U2a7C27", linkId: "plink_1UruYWHpkg1TPQ8wp6eghsDa" },
            8: { url: "https://buy.stripe.com/test_28E28r43d2nD52h82aa7C2q", linkId: "plink_1UruZ3Hpkg1TPQ8wSlm6HuBs" },
            9: { url: "https://buy.stripe.com/test_14AcN5fLV6DT9ixbema7C2A", linkId: "plink_1UruZKHpkg1TPQ8wEGpFVB8d" },
            10: { url: "https://buy.stripe.com/test_8x29ATdDNfap1Q52HQa7C2P", linkId: "plink_1UruZmHpkg1TPQ8wXPct7biV" }
        },
        600: {
            2: { url: "https://buy.stripe.com/test_eVq6oH2Z90fv52h2HQa7C0X", linkId: "plink_1UruW5Hpkg1TPQ8wKxtndZts" },
            3: { url: "https://buy.stripe.com/test_14A00jbvF9Q57apfuCa7C15", linkId: "plink_1UruWUHpkg1TPQ8wy9r5lBn4" },
            4: { url: "https://buy.stripe.com/test_28EfZharB7HXamBeqya7C1k", linkId: "plink_1UruX3Hpkg1TPQ8wGA2kQOQl" },
            5: { url: "https://buy.stripe.com/test_eVq7sL57hd2hamB96ea7C1C", linkId: "plink_1UruXcHpkg1TPQ8wlEd8t2B7" },
            6: { url: "https://buy.stripe.com/test_aFaaEXeHR1jz7apciqa7C1P", linkId: "plink_1UruXuHpkg1TPQ8wQjhmHSUu" },
            7: { url: "https://buy.stripe.com/test_3cIcN5gPZaU90M12HQa7C26", linkId: "plink_1UruYTHpkg1TPQ8wyocjMbXE" },
            8: { url: "https://buy.stripe.com/test_9B600j57he6ldyN82aa7C2n", linkId: "plink_1UruYzHpkg1TPQ8w4MLeTreQ" },
            9: { url: "https://buy.stripe.com/test_14A7sL1V53rHeCR1DMa7C2x", linkId: "plink_1UruZHHpkg1TPQ8wnULaqu5m" },
            10: { url: "https://buy.stripe.com/test_cNicN557h4vLeCRgyGa7C2N", linkId: "plink_1UruZjHpkg1TPQ8w8iWDeNHN" }
        },
        650: {
            2: { url: "https://buy.stripe.com/test_4gM6oHfLVaU9cuJgyGa7C0P", linkId: "plink_1UruVqHpkg1TPQ8wjqfTTNqE" },
            3: { url: "https://buy.stripe.com/test_14A4gz0R14vLgKZ96ea7C1b", linkId: "plink_1UruWdHpkg1TPQ8wocDRaLKY" },
            4: { url: "https://buy.stripe.com/test_9B63cv7fpget7apgyGa7C1i", linkId: "plink_1UruX0Hpkg1TPQ8whk5wvsqu" },
            5: { url: "https://buy.stripe.com/test_4gM9AT43dgetamB5U2a7C1B", linkId: "plink_1UruXZHpkg1TPQ8wsdYLs158" },
            6: { url: "https://buy.stripe.com/test_8x24gz0R13rH8et3LUa7C1T", linkId: "plink_1UruXzHpkg1TPQ8wEiXMFYf8" },
            7: { url: "https://buy.stripe.com/test_28EeVdeHR9Q552hbema7C25", linkId: "plink_1UruYQHpkg1TPQ8woW2cDS2t" },
            8: { url: "https://buy.stripe.com/test_4gM6oH57haU966l6Y6a7C2m", linkId: "plink_1UruYwHpkg1TPQ8wGsLkB1tH" },
            9: { url: "https://buy.stripe.com/test_aFa14n6blaU966l2HQa7C2w", linkId: "plink_1UruZEHpkg1TPQ8wjzLOrY4T" },
            10: { url: "https://buy.stripe.com/test_7sYaEXdDN6DTgKZbema7C2Q", linkId: "plink_1UruZnHpkg1TPQ8w8kgG9JMR" }
        },
        700: {
            2: { url: "https://buy.stripe.com/test_5kQ4gz9nxaU9gKZ82aa7C0Q", linkId: "plink_1UruVsHpkg1TPQ8wK5gWRhO3" },
            3: { url: "https://buy.stripe.com/test_aFa3cv43d6DTcuJ1DMa7C18", linkId: "plink_1UruWZHpkg1TPQ8wJ0fUDHCh" },
            4: { url: "https://buy.stripe.com/test_8x25kD7fp8M12U9gyGa7C1t", linkId: "plink_1UruXHHpkg1TPQ8wSHxsvBWf" },
            5: { url: "https://buy.stripe.com/test_fZu28rfLVbYd8et96ea7C1A", linkId: "plink_1UruXVHpkg1TPQ8w9PY7vqZ2" },
            6: { url: "https://buy.stripe.com/test_8x24gzczJd2h3Yd2HQa7C1Q", linkId: "plink_1UruXwHpkg1TPQ8wCJSURYdq" },
            7: { url: "https://buy.stripe.com/test_6oU5kD7fp0fv9ix82aa7C24", linkId: "plink_1UruYNHpkg1TPQ8wtG3i7uMT" },
            8: { url: "https://buy.stripe.com/test_00w28r8jt7HXdyNbema7C2j", linkId: "plink_1UruYsHpkg1TPQ8wjyuZT3hi" },
            9: { url: "https://buy.stripe.com/test_00w9ATgPZ7HXbqF1DMa7C2D", linkId: "plink_1UruZPHpkg1TPQ8wcgLcQwMY" },
            10: { url: "https://buy.stripe.com/test_8x2bJ1arB5zP8et2HQa7C2O", linkId: "plink_1UruZkHpkg1TPQ8wJmKXCPF2" }
        },
        750: {
            2: { url: "https://buy.stripe.com/test_7sYdR9czJ0fv0M12HQa7C0V", linkId: "plink_1UruW2Hpkg1TPQ8wwvusrJbb" },
            3: { url: "https://buy.stripe.com/test_8x29AT2Z94vLgKZbema7C17", linkId: "plink_1UruWWHpkg1TPQ8wUyvipu1B" },
            4: { url: "https://buy.stripe.com/test_7sY7sLeHRaU98etfuCa7C1o", linkId: "plink_1UruX7Hpkg1TPQ8wI1pJAfsT" },
            5: { url: "https://buy.stripe.com/test_aFa4gz9nx2nD9ixaaia7C1z", linkId: "plink_1UruXSHpkg1TPQ8wBx5umOqL" },
            6: { url: "https://buy.stripe.com/test_9B65kD0R1d2h9ixfuCa7C1O", linkId: "plink_1UruXtHpkg1TPQ8wzCK5DlR0" },
            7: { url: "https://buy.stripe.com/test_8x2bJ1dDN1jzdyN96ea7C23", linkId: "plink_1UruYIHpkg1TPQ8w8wSBIOYZ" },
            8: { url: "https://buy.stripe.com/test_6oUeVd0R15zPeCR6Y6a7C2i", linkId: "plink_1UruYpHpkg1TPQ8wJDc1ZwCy" },
            9: { url: "https://buy.stripe.com/test_eVq28r43d4vL3Yd2HQa7C2B", linkId: "plink_1UruZKHpkg1TPQ8wWkrgAEjN" },
            10: { url: "https://buy.stripe.com/test_00wbJ1eHR9Q52U982aa7C2L", linkId: "plink_1UruZgHpkg1TPQ8wYVAXQ9Q6" }
        },
        900: {
            2: { url: "https://buy.stripe.com/test_9B6fZhdDNget0M13LUa7C0T", linkId: "plink_1UruVyHpkg1TPQ8wZjFonjzp" },
            3: { url: "https://buy.stripe.com/test_aFadR96bl1jzfGVaaia7C14", linkId: "plink_1UruWTHpkg1TPQ8wfmV1pcPs" },
            4: { url: "https://buy.stripe.com/test_bJeeVdfLV9Q50M13LUa7C1l", linkId: "plink_1UruX4Hpkg1TPQ8wbsL6RDoG" },
            5: { url: "https://buy.stripe.com/test_eVq4gz6ble6lcuJ6Y6a7C1y", linkId: "plink_1UruXPHpkg1TPQ8wklOe0I3m" },
            6: { url: "https://buy.stripe.com/test_00w5kDczJbYd1Q582aa7C1M", linkId: "plink_1UruXqHpkg1TPQ8wfuypF9aq" },
            7: { url: "https://buy.stripe.com/test_9B66oHfLVd2h2U9dmua7C22", linkId: "plink_1UruYFHpkg1TPQ8wxYgbe5RH" },
            8: { url: "https://buy.stripe.com/test_eVq28rczJ9Q5fGV3LUa7C2h", linkId: "plink_1UruYmHpkg1TPQ8weF8k5gxM" },
            9: { url: "https://buy.stripe.com/test_00w3cvarB6DTeCRaaia7C2y", linkId: "plink_1UruZHHpkg1TPQ8wrEl7gUzc" },
            10: { url: "https://buy.stripe.com/test_6oU7sLdDNd2h3Ydbema7C2J", linkId: "plink_1UruZcHpkg1TPQ8wNj1WjkOd" }
        },
        1000: {
            2: { url: "https://buy.stripe.com/test_00w14n0R1bYd8et6Y6a7C0O", linkId: "plink_1UruVNHpkg1TPQ8w3N854kv3" },
            3: { url: "https://buy.stripe.com/test_14A3cvarBbYd0M196ea7C13", linkId: "plink_1UruWQHpkg1TPQ8w7964dsoi" },
            4: { url: "https://buy.stripe.com/test_bJefZh1V54vL66leqya7C1j", linkId: "plink_1UruX1Hpkg1TPQ8wSrVCkBkz" },
            5: { url: "https://buy.stripe.com/test_3cI28rbvF4vLdyN0zIa7C1x", linkId: "plink_1UruXMHpkg1TPQ8wnZaxXEZh" },
            6: { url: "https://buy.stripe.com/test_eVq14narB3rHcuJ6Y6a7C1K", linkId: "plink_1UruXmHpkg1TPQ8wssemJHpd" },
            7: { url: "https://buy.stripe.com/test_14A00j8jt9Q52U94PYa7C21", linkId: "plink_1UruYCHpkg1TPQ8wN6YVzxDM" },
            8: { url: "https://buy.stripe.com/test_8x24gzbvF8M19ixciqa7C2f", linkId: "plink_1UruYjHpkg1TPQ8wv5tKATCP" },
            9: { url: "https://buy.stripe.com/test_aFa9AT57h0fv9ixgyGa7C2v", linkId: "plink_1UruZDHpkg1TPQ8wCsqfE1p5" },
            10: { url: "https://buy.stripe.com/test_fZu7sLdDNbYdbqF4PYa7C2H", linkId: "plink_1UruZXHpkg1TPQ8wa9ZcWPt8" }
        }
    };

    function find(event, quantity) {
        if (!event?.checkout || event.checkout.price !== event.price ||
            !Number.isInteger(quantity) || quantity < 1 || quantity > 10) return null;
        if (quantity === 1) return event.checkout;
        return fixed[event.price]?.[quantity] || null;
    }

    function url(event, quantity, reference) {
        const link = find(event, quantity);
        if (!link) return null;
        return link.url + "?client_reference_id=E" + event.id + "-" + encodeURIComponent(reference);
    }

    return { find, url };
})();

if (typeof module !== "undefined") module.exports = TicketLinks;
