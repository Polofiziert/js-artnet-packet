/**
 * @fileoverview Implements a base Class for all Art-Net Devices.
 * @author Polofiziert
 */

/*
All devices have in common:
1. Answer to a ArtPoll with ArtPollReply
2. ArtDmx Transmit Loops - 0-44Hz or more. Or on ArtSync.
3. ArtDmx Merge
4. Basic internal information for ArtPollReply.
5. Port Configurations.


 */
