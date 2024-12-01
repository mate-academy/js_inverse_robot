'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const key in robot) {
    let count = 0;

    for (const key2 in robot) {
      if (robot[key] === robot[key2]) {
        count++;
      }

      if (count === 2) {
        return null;
      }
    }
  }

  for (const key in robot) {
    result[robot[key]] = key;
  }

  return result;
}

module.exports = inverseRobot;
