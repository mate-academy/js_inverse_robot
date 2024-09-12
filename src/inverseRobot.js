'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverseR = {};
  let counter = 0;

  for (const key in robot) {
    for (const item in robot) {
      if (robot[key] === robot[item]) {
        counter++;
      }
    }

    if (counter > 1) {
      return null;
    }
    counter = 0;
  }

  for (const key in robot) {
    reverseR[robot[key]] = key;
  }

  return reverseR;
}

module.exports = inverseRobot;
