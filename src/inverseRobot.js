'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inverseObj = {};

  for (const char in robot) {
    if (inverseObj.hasOwnProperty(robot[char])) {
      return null;
    } else {
      inverseObj[robot[char]] = char;
    };
  };

  return inverseObj;
};

module.exports = inverseRobot;
